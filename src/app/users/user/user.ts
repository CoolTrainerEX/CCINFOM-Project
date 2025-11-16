import { Component, computed, signal } from "@angular/core";
import { ActivatedRoute } from "@angular/router";
import { FontAwesomeModule } from "@fortawesome/angular-fontawesome";
import {
  faRulerVertical,
  faUserMinus,
  faUserPlus,
  faWeightHanging,
} from "@fortawesome/free-solid-svg-icons";
import { Db } from "../../db/db";
import { UserEntry } from "../../db/entry/user-entry";
import { toSignal } from "@angular/core/rxjs-interop";
import { AsyncPipe } from "@angular/common";
import { Stats } from "../../stats/stats";
import { RunsList } from "../../runs/runs-list/runs-list";
import { RoutesList } from "../../routes/routes-list/routes-list";
import { RunEntry } from "../../db/entry/run-entry";
import { RouteEntry } from "../../db/entry/route-entry";
import { Session } from "../../session";
import { FollowingEntry } from "../../db/entry/following-entry";
import { LeaderboardEntry } from "../../db/entry/leaderboard-entry";

@Component({
  selector: "app-user",
  imports: [AsyncPipe, FontAwesomeModule, RunsList, RoutesList, Stats],
  templateUrl: "./user.html",
  styleUrl: "./user.css",
})
export class User {
  public readonly faRulerVertical = faRulerVertical;
  public readonly faWeightHanging = faWeightHanging;
  public readonly faUserPlus = faUserPlus;
  public readonly faUserMinus = faUserMinus;

  public readonly entry;
  public readonly runsList;
  public readonly routesList;
  public readonly stats;
  public readonly canFollow;
  private readonly updateCanFollow = signal(false);

  public constructor(
    private readonly route: ActivatedRoute,
    private readonly db: Db,
    private readonly session: Session,
  ) {
    const params = toSignal(route.params);

    this.entry = computed(
      async () =>
        (
          await db.read({
            entry: UserEntry,
            clause: "WHERE users.id = ?",
            bindValues: [params()!["id"]],
          })
        )[0],
    );

    this.runsList = computed(async () =>
      db.read({
        entry: RunEntry,
        clause: "WHERE runs.user_id = ? ORDER BY runs.date DESC",
        bindValues: [(await this.entry()).id],
      }),
    );

    this.routesList = computed(async () =>
      db.read({
        entry: RouteEntry,
        clause: "WHERE routes.user_id = ?",
        bindValues: [(await this.entry()).id],
      }),
    );

    this.stats = computed(async () =>
      db.read({
        entry: LeaderboardEntry,
        clause:
          "WHERE leaderboards.user_id = ? ORDER BY leaderboards.date DESC",
        bindValues: [(await this.entry()).id],
      }),
    );

    this.canFollow = computed(async () => {
      this.updateCanFollow();

      if (this.session.user()?.id === (await this.entry()).id) return 0;

      if (
        (
          await this.db.read({
            entry: FollowingEntry,
            clause: "WHERE followings.user_id = ? AND followings.follow_id = ?",
            bindValues: [this.session.user()?.id, (await this.entry()).id],
          })
        ).length
      )
        return 1;

      return 2;
    });
  }

  /**
   * Follows the user
   *
   * @author Justin Ryan Uy
   */
  public async follow() {
    await this.db.create(FollowingEntry, [
      { user_id: this.session.user()?.id, follow_id: (await this.entry()).id },
    ]);

    this.updateCanFollow.update((value) => !value);
  }

  /**
   * Unfollows the user
   *
   * @author Justin Ryan Uy
   */
  public async unfollow() {
    await this.db.delete({
      entry: FollowingEntry,
      clause: "WHERE user_id = ? AND follow_id = ?",
      bindValues: [this.session.user()?.id, (await this.entry()).id],
    });

    this.updateCanFollow.update((value) => !value);
  }
}
