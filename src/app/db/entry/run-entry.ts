import { inject } from "@angular/core";
import { Column, EntryData, Table } from "./entry";
import { Db } from "../db";
import { UserEntry } from "./user-entry";
import { RouteEntry } from "./route-entry";

/**
 * `Database` entry for the `runs` table
 *
 * @author Justin Ryan Uy
 */
@Table("runs")
export class RunEntry {
  public static readonly data: EntryData;

  @Column({ create: true, read: true }) public readonly user_id!: number;
  @Column({ create: true, read: true }) public readonly route_id!: number;
  @Column({ create: true, read: true }) public readonly date!: Date;
  @Column({ create: true, read: true })
  public readonly duration_seconds!: number;
  @Column({ create: true, read: true }) public readonly calories!: number;
  @Column({ create: true, read: true }) public readonly steps!: number;
  @Column({ create: true, read: true }) public readonly avg_heart_rate!: number;

  public get user() {
    return inject(Db)
      .read({
        entry: UserEntry,
        clause: "WHERE id = ?",
        bindValues: [this.user_id],
      })
      .then((value) => value[0]);
  }

  public get route() {
    return inject(Db)
      .read({
        entry: RouteEntry,
        clause: "WHERE id = ?",
        bindValues: [this.route_id],
      })
      .then((value) => value[0]);
  }
}
