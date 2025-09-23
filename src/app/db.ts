import { Injectable } from "@angular/core";
import Database, { QueryResult } from "@tauri-apps/plugin-sql";

/**
 * Database service to interact with the backend {@link Database}
 *
 * @author Justin Ryan Uy
 */
@Injectable({
  providedIn: "root",
})
export class Db {
  /**
   * Database
   *
   * @author Justin Ryan Uy
   */
  private db!: Database;

  /**
   * Constructor to initialize {@link Database}
   *
   * @author Justin Ryan Uy
   */
  public constructor() {
    this.initDb();
  }

  /**
   * Async function called by the constructor to initialize {@link Database}
   *
   * @author Justin Ryan Uy
   */
  private async initDb() {
    this.db = await Database.load("mysql://root:password@localhost/db_name");
  }

  /**
   * Takes an execute query for {@link Database}
   *
   * @author Justin Ryan Uy
   * @param query SQL query
   * @param bindValues Values of bindings in query
   * @returns Query result
   */
  public async execute(
    query: string,
    bindValues?: unknown[],
  ): Promise<QueryResult> {
    return await this.db.execute(query, bindValues);
  }

  /**
   * Takes a select query for {@link Database}
   *
   * @author Justin Ryan Uy
   * @template T Query result type
   * @param query SQL query
   * @param bindValues Values of bindings in query
   * @returns Query result
   */
  public async select<T>(query: string, bindValues?: unknown[]): Promise<T> {
    return await this.db.select(query, bindValues);
  }
}
