import { Component, Input } from "@angular/core";
import { Db } from "../db";
import { QueryResult } from "@tauri-apps/plugin-sql";

/**
 * Lists database queries
 *
 * @author Justin Ryan Uy
 * @see {@link Db}
 */
@Component({
  selector: "app-list",
  imports: [],
  templateUrl: "./list.html",
  styleUrl: "./list.css",
})
export class List {
  /**
   * Database column to list
   *
   * @author Justin Ryan Uy
   * @see {@link Db.select}
   */
  @Input("column") public column!: string;

  /**
   * Database table to get
   *
   * @author Justin Ryan Uy
   * @see {@link Db.select}
   */
  @Input("table") public table!: string;

  /**
   * Query result
   *
   * @private
   * @author Justin Ryan Uy
   */
  public result!: string[];

  /**
   * Queries the Database with input values
   *
   * @author Justin Ryan Uy
   * @param db Database service
   */
  public constructor(private readonly db: Db) {
    this.initResult();
  }

  /**
   * Async function called by the constructor to initialize {@link result}
   *
   * @author Justin Ryan Uy
   */
  private async initResult() {
    this.result = await this.db.select("SELECT ? FROM ?;", [
      this.column,
      this.table,
    ]);
  }
}
