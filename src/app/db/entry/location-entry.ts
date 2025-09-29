import { Column, EntryData, Table } from "./entry";

/**
 * `Database` entry for the `locations` table
 *
 * @author Justin Ryan Uy
 */
@Table("locations")
export class LocationEntry {
  public static readonly data: EntryData;

  @Column({read: true}) public readonly name: string;
  @Column({read: true}) public readonly sequence: number;
}
