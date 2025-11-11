import { inject } from "@angular/core";
import { Column, EntryData, Table } from "./entry";
import { UserEntry } from "./user-entry";
import { Db } from "../db";

/**
 * `Database` entry for the `followings` table
 *
 * @author Justin Ryan Uy
 */
@Table("followings")
export class FollowingEntry {
  public static readonly data: EntryData;

  @Column({ create: true, read: true }) public readonly user_id!: number;
  @Column({ create: true, read: true }) public readonly follow_id!: number;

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

  /**
   * Gets the {@link UserEntry} of {@link follow_id}
   *
   * @param db {@link Db} to query
   * @returns Follow user
   */
  public async getFollow(db: Db) {
    return (
      await db.read({
        entry: UserEntry,
        clause: "WHERE id = ?",
        bindValues: [this.follow_id],
      })
    )[0];
  }
}
