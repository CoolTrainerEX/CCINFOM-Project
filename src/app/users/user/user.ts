import {
  Component,
  computed,
  input,
  numberAttribute,
  signal,
} from "@angular/core";
import { FontAwesomeModule } from "@fortawesome/angular-fontawesome";
import {
  faRulerVertical,
  faUserMinus,
  faUserPlus,
  faWeightHanging,
} from "@fortawesome/free-solid-svg-icons";
import { Db } from "../../db/db";
import { UserEntry } from "../../db/entry/user-entry";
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
  /**
   * User ID
   *
   * @author Justin Ryan Uy
   */
  public readonly id = input.required<number>();

  public readonly faRulerVertical = faRulerVertical;
  public readonly faWeightHanging = faWeightHanging;
  public readonly faUserPlus = faUserPlus;
  public readonly faUserMinus = faUserMinus;

  public readonly entry = computed(
    async () =>
      (
        await this.db.read({
          entry: UserEntry,
          clause: "WHERE users.id = ?",
          bindValues: [this.id()],
        })
      )[0],
  );

  public readonly runsList = computed(async () =>
    this.db.read({
      entry: RunEntry,
      clause: "WHERE runs.user_id = ? ORDER BY runs.date DESC",
      bindValues: [(await this.entry()).id],
    }),
  );

  public readonly routesList = computed(async () =>
    this.db.read({
      entry: RouteEntry,
      clause: "WHERE routes.user_id = ?",
      bindValues: [(await this.entry()).id],
    }),
  );

  public readonly stats = computed(async () =>
    this.db.read({
      entry: LeaderboardEntry,
      clause: "WHERE leaderboards.user_id = ? ORDER BY leaderboards.date DESC",
      bindValues: [(await this.entry()).id],
    }),
  );

  public readonly canFollow = computed(async () => {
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

  private readonly updateCanFollow = signal(false);

  public constructor(
    private readonly db: Db,
    private readonly session: Session,
  ) {}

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
