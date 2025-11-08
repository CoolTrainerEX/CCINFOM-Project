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

  public get user() {
    return inject(Db)
      .read({
        entry: UserEntry,
        clause: "WHERE id = ?",
        bindValues: [this.user_id],
      })
      .then((value) => value[0]);
  }

  public get follow() {
    return inject(Db)
      .read({
        entry: UserEntry,
        clause: "WHERE id = ?",
        bindValues: [this.follow_id],
      })
      .then((value) => value[0]);
  }
}
