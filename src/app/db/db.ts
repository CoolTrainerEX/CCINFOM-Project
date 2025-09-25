import { Injectable } from "@angular/core";
import Database, { QueryResult } from "@tauri-apps/plugin-sql";
import { Query } from "./query";
import { Result } from "./result/result";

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
  private db = Database.load("mysql://root:password@localhost/datapace");

  /**
   * Takes an execute query for {@link Database}
   *
   * @author Justin Ryan Uy
   * @param query SQL query
   * @returns Query result
   */
  public async execute(query: Query): Promise<QueryResult> {
    return await (await this.db).execute(query.query, query.bindvalues);
  }

  /**
   * Takes a select query for {@link Database}
   *
   * @author Justin Ryan Uy
   * @template T Query result type
   * @param query SQL query
   * @returns Query result
   */
  public async select(query: Query): Promise<Result[]> {
    return await (await this.db).select(query.query, query.bindvalues);
  }
}
