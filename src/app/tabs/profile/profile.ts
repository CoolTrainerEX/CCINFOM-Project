import { Component, computed } from "@angular/core";
import { Db } from "../../db/db";
import { Session } from "../../session";
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from "@angular/forms";
import {
  faKey,
  faRulerVertical,
  faUser,
  faWeightHanging,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeModule } from "@fortawesome/angular-fontawesome";
import { UserEntry } from "../../db/entry/user-entry";
import { User } from "../../users/user/user";
import { SubscriptionsList } from "../../subscriptions/subscriptions-list/subscriptions-list";
import { SubscriptionEntry } from "../../db/entry/subscription-entry";
import { AsyncPipe } from "@angular/common";

@Component({
  selector: "app-profile",
  imports: [
    User,
    SubscriptionsList,
    AsyncPipe,
    ReactiveFormsModule,
    FontAwesomeModule,
  ],
  templateUrl: "./profile.html",
  styleUrl: "./profile.css",
})
export class Profile {
  public readonly faUser = faUser;
  public readonly faKey = faKey;
  public readonly faRulerVertical = faRulerVertical;
  public readonly faWeightHanging = faWeightHanging;

  public readonly userId = computed(() => this.session.user()?.id);

  public readonly subscriptionsList = computed(() =>
    this.db.read({
      entry: SubscriptionEntry,
      clause:
        "WHERE subscriptions.user_id = ? ORDER BY subscriptions.start_date DESC",
      bindValues: [this.session.user()?.id],
    }),
  );

  public tab: "stats" | "account" | "subscription" = "stats";
  public error?: Error;

  public readonly updateForm = new FormGroup({
    name: new FormControl(""),
    password: new FormControl(""),
    height: new FormControl(NaN, Validators.min(0)),
    weight: new FormControl(NaN, Validators.min(0)),
  });

  public constructor(
    private readonly db: Db,
    private readonly session: Session,
  ) {}

  public async update() {
    delete this.error;

    if (this.updateForm.invalid) {
      this.error = new Error("Invalid fields.");
      return;
    }

    try {
      await this.db.update(
        {
          entry: UserEntry,
          clause: "WHERE users.id = ?",
          bindValues: [this.session.user()?.id],
        },
        Object.fromEntries(
          Object.entries(this.updateForm.value).filter(([_, value]) => value),
        ),
      );
    } catch (error) {
      this.updateForm.controls.name.setErrors({ nameExists: true });
      this.error = new Error("Username already exists.");
      return;
    }
  }
}
