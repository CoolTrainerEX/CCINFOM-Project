import { Db } from "../db";
import { Column, EntryData, Table } from "./entry";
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
  public readonly name?: string;
  @Column({ create: true, read: true, update: true })
  public readonly distance?: number;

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
}
