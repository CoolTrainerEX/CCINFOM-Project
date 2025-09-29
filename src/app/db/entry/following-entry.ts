import { Column, EntryData, Table } from "./entry";

/**
 * `Database` entry for the `followings` table
 *
 * @author Justin Ryan Uy
 */
@Table("followings")
export class FollowingEntry {
  public static readonly data: EntryData;

  @Column({ create: true, read: true }) public readonly user_id: number;
  @Column({ create: true, read: true }) public readonly follow_id: number;

  public constructor(user_id: number, follow_id: number) {
    this.user_id = user_id;
    this.follow_id = follow_id;
  }
}
