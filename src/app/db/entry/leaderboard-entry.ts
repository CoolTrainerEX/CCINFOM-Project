import { inject } from "@angular/core";
import { Column, EntryData, Table } from "./entry";
import { Db } from "../db";
import { UserEntry } from "./user-entry";

/**
 * `Database` entry for the `leaderboards` table
 *
 * @author Justin Ryan Uy
 */
@Table("leaderboards")
export class LeaderboardEntry {
  public static readonly data: EntryData;

  @Column({ read: true }) public readonly user_id!: number;
  @Column({ read: true }) public readonly metric!:
    | "DISTANCE"
    | "CALORIES"
    | "STEPS";
  @Column({ read: true }) public readonly value!: number;
  @Column({ read: true }) public readonly date!: Date;

  public get user() {
    return inject(Db)
      .read({
        entry: UserEntry,
        clause: "WHERE id = ?",
        bindValues: [this.user_id],
      })
      .then((value) => value[0]);
  }
}
