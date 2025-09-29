import { Column, EntryData, Table } from "./entry";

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
}
