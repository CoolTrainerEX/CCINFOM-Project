import { Component, computed, signal } from "@angular/core";
import { Db } from "../../db/db";
import { Session } from "../../session";
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from "@angular/forms";
import {
  faCalendar,
  faCalendarCheck,
  faCalendarXmark,
  faKey,
  faMoneyBill,
  faRightFromBracket,
  faRulerVertical,
  faUser,
  faWeightHanging,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeModule } from "@fortawesome/angular-fontawesome";
import { UserEntry } from "../../db/entry/user-entry";
import { User } from "../../users/user/user";
import { SubscriptionsList } from "../../subscriptions/subscriptions-list/subscriptions-list";
import { SubscriptionEntry } from "../../db/entry/subscription-entry";
import {
  AsyncPipe,
  DatePipe,
  DecimalPipe,
  TitleCasePipe,
} from "@angular/common";
import { SubscriptionDetailEntry } from "../../db/entry/subscription-detail-entry";

@Component({
  selector: "app-profile",
  imports: [
    User,
    SubscriptionsList,
    AsyncPipe,
    DatePipe,
    TitleCasePipe,
    DecimalPipe,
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
  public readonly faCalendarCheck = faCalendarCheck;
  public readonly faCalendarXmark = faCalendarXmark;
  public readonly faCalendar = faCalendar;
  public readonly faMoneyBill = faMoneyBill;
  public readonly faRightFromBracket = faRightFromBracket;

  public readonly userId = computed(() => this.session.user()?.id);

  public readonly userSubscription = computed(
    async () =>
      (
        await this.db.read({
          entry: SubscriptionEntry,
          clause:
            "WHERE subscriptions.user_id = ? AND NOW() BETWEEN subscriptions.start_date AND subscriptions.end_date",
          bindValues: [this.session.user()?.id],
        })
      )[0],
  );

  public readonly subscriptionsList = computed(() => {
    this.updateSubscriptionsList();

    return this.db.read({
      entry: SubscriptionEntry,
      clause:
        "WHERE subscriptions.user_id = ? ORDER BY subscriptions.start_date DESC",
      bindValues: [this.session.user()?.id],
    });
  });

  private readonly updateSubscriptionsList = signal(false);

  public readonly subscriptionDetails;

  public tab: "stats" | "account" | "subscription" = "stats";
  public error?: Error;

  public readonly updateForm = new FormGroup({
    name: new FormControl(""),
    password: new FormControl(""),
    height: new FormControl(NaN, Validators.min(0)),
    weight: new FormControl(NaN, Validators.min(0)),
  });

  public readonly subscribeForm = new FormGroup({
    plan: new FormControl("", Validators.required),
    method: new FormControl("", Validators.required),
  });

  public constructor(
    private readonly db: Db,
    private readonly session: Session,
  ) {
    this.subscriptionDetails = db.read({
      entry: SubscriptionDetailEntry,
    });
  }

  /**
   * Updates user information
   *
   * @returns `void`
   */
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
        this.updateForm.value as UserEntry,
      );
    } catch (error) {
      this.updateForm.controls.name.setErrors({ nameExists: true });
      this.error = new Error("Username already exists.");
      return;
    }
  }

  /**
   * Subscribes the user
   *
   * @author Justin Ryan Uy
   * @returns `void`
   */
  public async subscribe() {
    if (this.subscribeForm.invalid) return;

    await this.db.create(SubscriptionEntry, [
      {
        ...this.subscribeForm.value,
        user_id: this.session.user()?.id,
      } as SubscriptionEntry,
    ]);

    this.updateSubscriptionsList.update((value) => !value);
  }

  /**
   * Logs the user out
   *
   * @author Justin Ryan Uy
   */
  public logout() {
    this.session.logout();
  }
}
