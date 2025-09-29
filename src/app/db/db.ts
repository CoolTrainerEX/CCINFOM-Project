import { Injectable } from "@angular/core";
import Database from "@tauri-apps/plugin-sql";
import { EntryClass } from "./entry/entry-class";

/**
 * `Database` service to interact with the backend {@link Database}
 *
 * @author Justin Ryan Uy
 * @see {@link Database}
 */
@Injectable({
  providedIn: "root",
})
export class Db {
  /**
   * `Database`
   *
   * @author Justin Ryan Uy
   */
  #db = Database.load("mysql://user:password@localhost/datapace");

  /**
   * Gets the {@link Database}
   *
   * @author Justin Ryan Uy
   */
  public get getDb() {
    return this.#db;
  }

  /**
   * Does a `SELECT` query into the {@link Database}
   *
   * @author Justin Ryan Uy
   * @param c Table entry class
   * @param clause Query `WHERE` clause
   * @param bindValues Values to put in {@link clause}
   * @returns List of entries
   */
  public async select<T>(
    c: EntryClass<T>,
    clause: `WHERE ${string}`,
    bindValues?: unknown[],
  ): Promise<T[]> {
    return (await this.#db).select(
      `SELECT ${c.data.columnString("read")} FROM ${c.data.table} ` + clause,
      bindValues,
    );
  }
}
