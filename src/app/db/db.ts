import { Injectable } from "@angular/core";
import Database from "@tauri-apps/plugin-sql";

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
   * Gets the {@link Database}
   *
   * @author Justin Ryan Uy
   */
  public get getDb() {
    return this.db;
  }
}
