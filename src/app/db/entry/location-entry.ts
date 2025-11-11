import { inject } from "@angular/core";
import { Column, EntryData, Table } from "./entry";
import { Db } from "../db";
import { RouteEntry } from "./route-entry";

/**
 * `Database` entry for the `locations` table
 *
 * @author Justin Ryan Uy
 */
@Table("locations")
export class LocationEntry {
  public static readonly data: EntryData;

  @Column({ create: true, read: true }) public readonly route_id?: number;
  @Column({ create: true, read: true, update: true })
  public readonly name!: string;
  @Column({ create: true, read: true }) public readonly sequence?: number;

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
