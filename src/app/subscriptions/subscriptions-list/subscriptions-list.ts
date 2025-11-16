import { Component, input } from "@angular/core";
import { SubscriptionEntry } from "../../db/entry/subscription-entry";
import {
  faCalendarCheck,
  faCalendarXmark,
  faHandHoldingDollar,
  faMoneyBill,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeModule } from "@fortawesome/angular-fontawesome";
import { DatePipe, DecimalPipe, TitleCasePipe } from "@angular/common";

@Component({
  selector: "app-subscriptions-list",
  imports: [TitleCasePipe, DatePipe, DecimalPipe, FontAwesomeModule],
  templateUrl: "./subscriptions-list.html",
  styleUrl: "./subscriptions-list.css",
})
export class SubscriptionsList {
  /**
   * List to display
   *
   * @author Justin Ryan Uy
   */
  public readonly list = input.required<SubscriptionEntry[]>();

  public readonly faHandHoldingDollar = faHandHoldingDollar;
  public readonly faCalendarCheck = faCalendarCheck;
  public readonly faCalendarXmark = faCalendarXmark;
  public readonly faMoneyBill = faMoneyBill;
}
