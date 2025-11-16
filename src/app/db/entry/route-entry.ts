import { Column, EntryData, Join, Table } from "./entry";
import { UserEntry } from "./user-entry";

/**
 * `Database` entry for the `routes` table
 *
 * @author Justin Ryan Uy
 */
@Table("routes")
export class RouteEntry {
  public static readonly data: EntryData;

  @Column({ read: true }) public readonly id?: number;
  @Column({ create: true, read: true }) public readonly user_id?: number;
  @Column({ create: true, read: true, update: true })
  public readonly name!: string;
  @Column({ create: true, read: true, update: true })
  public readonly distance!: number;

  @Join(UserEntry, "user_id", "id") public readonly user?: UserEntry;
}
