import { Injectable } from "@angular/core";
import { Db } from "./db";

/**
 * Service to hold session data
 *
 * @author Justin Ryan Uy
 */
@Injectable({
  providedIn: "root",
})
export class Session {
  /**
   * ID of current active user
   *
   * @author Justin Ryan Uy
   */
  private userId?: number;

  constructor(private readonly db: Db) {}

  /**
   * Gets the active user ID
   *
   * @author Justin Ryan Uy
   */
  public get getUserId(): number | undefined {
    return this.userId;
  }

  /**
   * Logs the user in by getting the user ID from {@link Db}
   *
   * @author Justin Ryan Uy
   * @param name Username
   */
  public async login(name: string) {
    this.userId = await this.db.select({
      query: "SELECT user_id FROM users WHERE name = ?",
      bindvalues: [name],
    });
  }

  public logout() {
    this.userId = undefined;
  }
}
