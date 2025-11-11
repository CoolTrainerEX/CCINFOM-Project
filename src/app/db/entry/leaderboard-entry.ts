import { Column, EntryData, Join, Table } from "./entry";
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

  @Join(UserEntry, "user_id", "id") public readonly user!: UserEntry;
}
