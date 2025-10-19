import { Column, EntryData, Table } from "./entry";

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
  public readonly name?: string;
  @Column({ create: true, read: true, update: true })
  public readonly distance?: number;
}
