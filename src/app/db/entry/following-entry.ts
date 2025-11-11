import { Column, EntryData, Join, Table } from "./entry";
import { UserEntry } from "./user-entry";

/**
 * `Database` entry for the `followings` table
 *
 * @author Justin Ryan Uy
 */
@Table("followings")
export class FollowingEntry {
  public static readonly data: EntryData;

  @Column({ create: true, read: true }) public readonly user_id!: number;
  @Column({ create: true, read: true }) public readonly follow_id!: number;

  @Join(UserEntry, "user_id", "id") public readonly user?: UserEntry;
  @Join(UserEntry, "follow_id", "id") public readonly follow?: UserEntry;
}
