import { Column, EntryData, Join, Table } from "./entry";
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
  @Column({ read: true }) public readonly date?: Date;
  @Column({ create: true, read: true })
  public readonly duration_seconds!: number;
  @Column({ create: true, read: true }) public readonly calories!: number;
  @Column({ create: true, read: true }) public readonly steps!: number;
  @Column({ create: true, read: true }) public readonly avg_heart_rate!: number;

  @Join(UserEntry, "user_id", "id") public readonly user?: UserEntry;
  @Join(RouteEntry, "route_id", "id") public readonly route?: UserEntry;
}
