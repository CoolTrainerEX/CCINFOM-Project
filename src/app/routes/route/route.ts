import { Component, computed, input } from "@angular/core";
import { RouterLink } from "@angular/router";
import { RouteEntry } from "../../db/entry/route-entry";
import { Db } from "../../db/db";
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
    RouterLink,
  ],
  templateUrl: "./route.html",
  styleUrl: "./route.css",
})
export class Route {
  /**
   * User ID
   *
   * @author Justin Ryan Uy
   */
  public readonly id = input.required<number>();

  public readonly faRulerHorizontal = faRulerHorizontal;
  public readonly faPersonRunning = faPersonRunning;
  public readonly faClock = faClock;
  public readonly faBolt = faBolt;
  public readonly faShoePrints = faShoePrints;
  public readonly faHeart = faHeart;

  public readonly entry = computed(
    async () =>
      (
        await this.db.read({
          entry: RouteEntry,
          clause: "WHERE routes.id = ?",
          bindValues: [this.id()],
        })
      )[0],
  );

  public readonly locationsList = computed(async () =>
    this.db.read({
      entry: LocationEntry,
      clause: "WHERE locations.route_id = ? ORDER BY locations.sequence",
      bindValues: [(await this.entry()).id],
    }),
  );

  public readonly overallUsers = computed(async () =>
    (
      await this.db.read({
        entry: RunEntry,
        clause: "WHERE runs.route_id = ? ORDER BY runs.date DESC",
        bindValues: [(await this.entry()).id],
      })
    ).map((value) => value.user!),
  );

  public readonly followingUsers = computed(async () =>
    (
      await this.db.read({
        entry: RunEntry,
        clause:
          "WHERE runs.route_id = ? AND runs.user_id IN (SELECT f.follow_id FROM followings f WHERE f.user_id = ?) ORDER BY runs.date DESC",
        bindValues: [(await this.entry()).id, this.session.user()?.id],
      })
    ).map((value) => value.user!),
  );

  public tab: "overall" | "following" = "overall";

  public readonly logForm = new FormGroup({
    duration_seconds: new FormControl(NaN, [
      Validators.required,
      Validators.min(0),
    ]),
    calories: new FormControl(NaN, [Validators.required, Validators.min(0)]),
    steps: new FormControl(NaN, [Validators.required, Validators.min(0)]),
    avg_heart_rate: new FormControl(NaN, [
      Validators.required,
      Validators.min(0),
    ]),
  });

  public constructor(
    private readonly db: Db,
    private readonly session: Session,
  ) {}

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
        ...this.logForm.value,
        user_id: this.session.user()?.id,
        route_id: (await this.entry()).id,
      } as RunEntry,
    ]);
  }
}
