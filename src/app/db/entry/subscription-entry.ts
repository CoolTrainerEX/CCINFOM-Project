import { Column, EntryData, Join, Table } from "./entry";
import { Db } from "../db";
import { UserEntry } from "./user-entry";
import { SubscriptionDetailEntry } from "./subscription-detail-entry";

/**
 * `Database` entry for the `subscriptions` table
 *
 * @author Justin Ryan Uy
 */
@Table("subscriptions")
export class SubscriptionEntry {
  public static readonly data: EntryData;

  @Column({ create: true, read: true }) public readonly user_id!: number;
  @Column({ create: true, read: true }) public readonly plan!:
    | "MONTHLY"
    | "YEARLY";
  @Column({ create: true, read: true }) public readonly method!:
    | "CASH"
    | "CARD";
  @Column({ read: true }) public readonly start_date?: Date;
  @Column({ read: true }) public readonly end_date?: Date;

  @Join(UserEntry, "user_id", "id") public readonly user?: UserEntry;
  @Join(SubscriptionDetailEntry, "plan", "plan")
  public readonly subscription_detail?: SubscriptionDetailEntry;
}
