import { Column, EntryData, Join, Table } from "./entry";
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

  @Join(RouteEntry, "route_id", "id") public readonly route?: RouteEntry;
}
