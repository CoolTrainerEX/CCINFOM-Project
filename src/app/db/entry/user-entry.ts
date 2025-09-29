import { Column, EntryData, Table } from "./entry-data";

/**
 * `Database` entry for the `users` table
 *
 * @author Justin Ryan Uy
 */
@Table("users")
export class UserEntry {
  public static readonly data: EntryData;

  @Column({ read: true }) public readonly id?: number;
  @Column({ create: true, read: true, update: true })
  public readonly name: string;
  @Column({ create: true, read: true, update: true })
  public readonly password: string;
  @Column({ create: true, read: true, update: true })
  public readonly height: number;
  @Column({ create: true, read: true, update: true })
  public readonly weight: number;

  constructor(name: string, password: string, height: number, weight: number) {
    this.name = name;
    this.password = password;
    this.height = height;
    this.weight = weight;
  }
}
