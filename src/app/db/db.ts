import { Injectable } from "@angular/core";
import Database, { QueryResult } from "@tauri-apps/plugin-sql";
import { EntryClass } from "./entry/entry";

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
   * Does an `INSERT` query into the {@link Database}
   *
   * @author Justin Ryan Uy
   * @template T Entry type
   * @param values Values to `INSERT`
   * @param param0 Table entry class
   * @returns Query result
   */
  public async create<T>(
    { data }: EntryClass<T>,
    values: T[],
  ) {
    return (await this.#db).execute(
      `INSERT INTO ${data.table}(${data.cols.create.join(", ")}) VALUES ${Array(
        values.length,
      )
        .fill(`(${data.cols.create.map(() => "?").join(", ")})`)
        .join(", ")}`,
      values.flatMap((value) => data.cols.create.map((col) => value[col])),
    );
  }

  /**
   * Does a `SELECT` query into the {@link Database}
   *
   * @author Justin Ryan Uy
   * @template T Entry type
   * @param param0 Table entry class
   * @param clause Query `WHERE` clause
   * @param bindValues Values to put in {@link clause}
   * @returns List of entries
   */
  public async read<T>(
    { data }: EntryClass<T>,
    clause?: `WHERE ${string}`,
    bindValues?: unknown[],
  ): Promise<T[]> {
    return (await this.#db).select(
      `SELECT ${data.cols.read.join(", ")} FROM ${data.table} ${clause ?? ""}`,
      bindValues,
    );
  }

  /**
   * Does an `UPDATE` query into the {@link Database}
   *
   * @author Justin Ryan Uy
   * @template T Entry type
   * @param param0 Table entry class
   * @param clause Query `WHERE` clause
   * @param bindValues Values to put in {@link clause}
   * @param value Value to `UPDATE`
   * @returns Query result
   */
  public async update<T extends object>(
    { data }: EntryClass<T>,
    value: T,
    clause?: `WHERE ${string}`,
    bindValues?: unknown[],
  ) {
    const cols = data.cols.update.filter(
      (col) => value[col] !== undefined && value[col] !== null,
    );

    if (cols.length === 0) throw new Error("No columns to update.");

    return (await this.#db).execute(
      `UPDATE ${data.table} SET ${cols.map((col) => `${String(col)} = ?`).join(", ")}  ${clause ?? ""}`,
      [...cols.map((col) => value[col]), ...(bindValues ?? [])],
    );
  }
  /**
   * Does a `DELETE` query into the {@link Database}
   *
   * @author Justin Ryan Uy
   * @template T Entry type
   * @param param0 Table entry class
   * @param clause Query `WHERE` clause
   * @param bindValues Values to put in {@link clause}
   * @returns Query result
   */
  public async delete<T>(
    { data }: EntryClass<T>,
    clause?: `WHERE ${string}`,
    bindValues?: unknown[],
  ) {
    return (await this.#db).execute(
      `DELETE FROM ${data.table} ${clause ?? ""}`,
      bindValues,
    );
  }
}
