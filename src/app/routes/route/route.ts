import { Component, computed } from "@angular/core";
import { ActivatedRoute, RouterLink } from "@angular/router";
import { RouteEntry } from "../../db/entry/route-entry";
import { Db } from "../../db/db";
import { toSignal } from "@angular/core/rxjs-interop";
import { AsyncPipe } from "@angular/common";
import { FontAwesomeModule } from "@fortawesome/angular-fontawesome";
import {
  faBolt,
  faClock,
  faHeart,
  faPersonRunning,
  faRulerHorizontal,
  faShoePrints,
} from "@fortawesome/free-solid-svg-icons";
import { LocationsList } from "../../locations/locations-list/locations-list";
import { LocationEntry } from "../../db/entry/location-entry";
import { RunEntry } from "../../db/entry/run-entry";
import { UsersList } from "../../users/users-list/users-list";
import { Session } from "../../session";
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from "@angular/forms";

@Component({
  selector: "app-route",
  imports: [
    LocationsList,
    UsersList,
    ReactiveFormsModule,
    AsyncPipe,
    FontAwesomeModule,
    RouterLink
],
  templateUrl: "./route.html",
  styleUrl: "./route.css",
})
export class Route {
  public readonly faRulerHorizontal = faRulerHorizontal;
  public readonly faPersonRunning = faPersonRunning;
  public readonly faClock = faClock;
  public readonly faBolt = faBolt;
  public readonly faShoePrints = faShoePrints;
  public readonly faHeart = faHeart;

  public readonly entry;
  public readonly locationsList;
  public readonly overallUsers;
  public readonly followingUsers;
  public tab: "overall" | "following" = "overall";

  public readonly logForm = new FormGroup({
    duration_seconds: new FormControl("", [
      Validators.required,
      Validators.min(0),
    ]),
    calories: new FormControl("", [Validators.required, Validators.min(0)]),
    steps: new FormControl("", [Validators.required, Validators.min(0)]),
    avg_heart_rate: new FormControl("", [
      Validators.required,
      Validators.min(0),
    ]),
  });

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
            entry: RouteEntry,
            clause: "WHERE routes.id = ?",
            bindValues: [params()!["id"]],
          })
        )[0],
    );

    this.locationsList = computed(async () =>
      db.read({
        entry: LocationEntry,
        clause: "WHERE locations.route_id = ? ORDER BY locations.sequence",
        bindValues: [(await this.entry()).id],
      }),
    );

    this.overallUsers = computed(async () =>
      (
        await db.read({
          entry: RunEntry,
          clause: "WHERE runs.route_id = ? ORDER BY runs.date DESC",
          bindValues: [(await this.entry()).id],
        })
      ).map((value) => value.user!),
    );

    this.followingUsers = computed(async () =>
      (
        await db.read({
          entry: RunEntry,
          clause:
            "WHERE runs.route_id = ? AND runs.user_id IN (SELECT f.follow_id FROM followings f WHERE f.user_id = ?) ORDER BY runs.date DESC",
          bindValues: [(await this.entry()).id, session.user()?.id],
        })
      ).map((value) => value.user!),
    );
  }

  public get usersList() {
    switch (this.tab) {
      case "overall":
        return this.overallUsers;
      case "following":
        return this.followingUsers;
    }
  }

  /**
   * Logs the route as a run
   *
   * @private
   * @author Justin Ryan Uy
   * @returns `void`
   */
  public async log() {
    if (this.logForm.invalid) return;

    this.db.create(RunEntry, [
      {
        ...Object.assign(new RunEntry(), this.logForm.value),
        user_id: this.session.user()?.id,
        route_id: (await this.entry()).id,
      } as RunEntry,
    ]);
  }
}
