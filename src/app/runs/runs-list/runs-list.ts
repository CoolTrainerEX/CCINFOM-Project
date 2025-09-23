import { Component, Input } from "@angular/core";
import { Query } from "../../query";
import { Db } from "../../db";
import { RunsListResult } from "./runs-list-result";

@Component({
  selector: "app-runs-list",
  imports: [],
  templateUrl: "./runs-list.html",
  styleUrl: "./runs-list.css",
})
export class RunsList {
  /**
   * Query to list. Must only use `WHERE` clause
   *
   * @author Justin Ryan Uy
   */
  @Input({ required: true }) public query?: Query;

  /**
   * Query result
   *
   * @author Justin Ryan Uy
   */
  public result?: RunsListResult[];

  /**
   * Constructor to initialize {@link result}
   *
   * @author Justin Ryan Uy
   * @param db Database service
   */
  constructor(private readonly db: Db) {
    this.initResult();
  }

  /**
   * Async function called by the constructor to initialize {@link result}
   *
   * @author Justin Ryan Uy
   */
  private async initResult() {
    this.result = await this.db.select({ query: "SELECT name, FROM runs ru JOIN users u ON ru.user_id = u.user_id" });
  }
}
