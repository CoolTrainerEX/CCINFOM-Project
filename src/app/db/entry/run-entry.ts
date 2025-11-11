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
   * Gets the {@link RouteEntry} of {@link route_id}
   *
   * @param db {@link Db} to query
   * @returns Route
   */
  public async getRoute(db: Db) {
    return (
      await db.read({
        entry: RouteEntry,
        clause: "WHERE id = ?",
        bindValues: [this.route_id],
      })
    )[0];
  }
}
