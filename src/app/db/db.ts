import { Injectable } from "@angular/core";
import Database from "@tauri-apps/plugin-sql";
import { EntryClass } from "./entry/entry";
import { Query } from "./query";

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
  public get db() {
    return this.#db;
  }

  /**
   * Does an `INSERT` query into the {@link Database}
   *
   * @author Justin Ryan Uy
   * @template T Entry type
   * @param param0 Table entry class
   * @param values Values to `INSERT`
   * @returns Query result
   */
  public async create<T extends object>({ data }: EntryClass<T>, values: T[]) {
    if (!data.cols.create.length) throw new Error("No columns to create.");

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
   * @param param0 Query
   * @returns List of entries
   */
  public async read<T extends object>({
    entry,
    clause,
    bindValues,
  }: Query<T>): Promise<T[]> {
    if (!entry.data.cols.read.length) throw new Error("No columns to read.");

    return (
      (await (
        await this.#db
      ).select(
        `SELECT ${entry.data.cols.read.join(", ")} FROM ${entry.data.table} ${clause ?? ""}`,
        bindValues,
      )) as unknown[]
    ).map((value) => Object.assign(new entry(), value) as T);
  }

  /**
   * Does an `UPDATE` query into the {@link Database}
   *
   * @author Justin Ryan Uy
   * @template T Entry type
   * @param param0 Query
   * @param value Value to `UPDATE`
   * @returns Query result
   */
  public async update<T extends object>(
    { entry: { data }, clause, bindValues }: Query<T>,
    value: T,
  ) {
    const cols = data.cols.update.filter((col) => value[col]);

    if (!cols.length) throw new Error("No columns to update.");

    return (await this.#db).execute(
      `UPDATE ${data.table} SET ${cols.map((col) => `${String(col)} = ?`).join(", ")}  ${clause ?? ""}`,
      [...cols.map((col) => value[col]), ...(bindValues ?? [])],
    );
  }

  /**
   * Does a `DELETE` query into the {@link Database}
   *
   * @author Justin Ryan Uy
   * @param param0 Query
   * @returns Query result
   */
  public async delete({ entry: { data }, clause, bindValues }: Query) {
    return (await this.#db).execute(
      `DELETE FROM ${data.table} ${clause ?? ""}`,
      bindValues,
    );
  }
}
