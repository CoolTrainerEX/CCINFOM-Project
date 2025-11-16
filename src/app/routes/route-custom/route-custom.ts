import { Component } from "@angular/core";
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from "@angular/forms";
import { LocationEntry } from "../../db/entry/location-entry";
import {
  faCheck,
  faMap,
  faMinus,
  faPlus,
  faRulerHorizontal,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeModule } from "@fortawesome/angular-fontawesome";
import { LocationsList } from "../../locations/locations-list/locations-list";
import { Router } from "@angular/router";
import { Db } from "../../db/db";
import { RouteEntry } from "../../db/entry/route-entry";
import { Session } from "../../session";

@Component({
  selector: "app-route-custom",
  imports: [LocationsList, ReactiveFormsModule, FontAwesomeModule],
  templateUrl: "./route-custom.html",
  styleUrl: "./route-custom.css",
})
export class RouteCustom {
  public readonly faMap = faMap;
  public readonly faRulerHorizontal = faRulerHorizontal;
  public readonly faPlus = faPlus;
  public readonly faMinus = faMinus;
  public readonly faCheck = faCheck;

  public readonly routeForm = new FormGroup({
    name: new FormControl("", Validators.required),
    distance: new FormControl("", [Validators.required, Validators.min(0)]),
  });

  public error?: Error;

  public readonly locationInput = new FormControl("", Validators.required);
  public readonly locationsList: LocationEntry[] = [];

  public constructor(
    private readonly router: Router,
    private readonly db: Db,
    private readonly session: Session,
  ) {}

  /**
   * Adds the route to the user
   *
   * @private
   * @author Justin Ryan Uy
   * @returns `void`
   */
  public async add() {
    delete this.error;

    if (this.routeForm.invalid) {
      this.error = new Error("Invalid fields.");
      return;
    }

    if (!this.locationsList.length) {
      this.routeForm.setErrors({ emptyLocationsList: true });
      this.error = new Error("Locations list is empty;");
      return;
    }

    const { lastInsertId } = await this.db.create(RouteEntry, [
      Object.assign(new RouteEntry(), {
        ...this.routeForm.value,
        user_id: this.session.user()?.id,
      }),
    ]);

    this.db.create(
      LocationEntry,
      this.locationsList.map((value) => ({ ...value, route_id: lastInsertId })),
    );

    this.router.navigate(["/route", lastInsertId]);
  }

  /**
   * Adds the location to {@link locationsList}
   *
   * @private
   * @author Justin Ryan Uy
   * @returns `void`
   */
  public addLocation() {
    delete this.error;

    if (this.locationInput.invalid) return;

    this.locationsList.push({
      route_id: NaN,
      name: this.locationInput.value!,
      sequence: this.locationsList.length + 1,
    });
  }
}
