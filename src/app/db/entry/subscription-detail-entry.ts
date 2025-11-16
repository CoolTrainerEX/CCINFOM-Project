import { Column, EntryData, Table } from "./entry";

/**
 * `Database` entry for the `subscription_details` table
 *
 * @author Justin Ryan Uy
 */
@Table("subscription_details")
export class SubscriptionDetailEntry {
  public static readonly data: EntryData;

  @Column({ read: true }) public readonly plan!: "MONTHLY" | "YEARLY";
  @Column({ read: true }) public readonly price!: number;
  @Column({ read: true }) public readonly duration_days!: number;
}
