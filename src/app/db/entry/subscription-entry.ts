import { inject } from "@angular/core";
import { Column, EntryData, Table } from "./entry";
import { Db } from "../db";
import { UserEntry } from "./user-entry";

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
  @Column({ create: true, read: true }) public readonly start_date!: Date;
  @Column({ create: true, read: true }) public readonly end_date!: Date;

  /**
   * Gets the {@link UserEntry} of {@link user_id}
   *
   * @param db {@link Db} to query
   * @returns User
   */
  public async getUser(db: Db) {
    return (
      await db.read({
        entry: UserEntry,
        clause: "WHERE id = ?",
        bindValues: [this.user_id],
      })
    )[0];
  }
}
