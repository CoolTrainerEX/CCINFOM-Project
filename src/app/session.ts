import { Injectable } from "@angular/core";
import { BehaviorSubject, Observable, of } from "rxjs";
import { Db } from "./db/db";
import { User } from "./db/result/user";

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
  private user = new BehaviorSubject<User | undefined>(undefined);

  public constructor(private readonly db: Db) {}

  /**
   * Gets the active user ID
   *
   * @author Justin Ryan Uy
   */
  public get getUserId(): Observable<User | undefined> {
    return this.user;
  }

  /**
   * Logs the user in by getting the user ID from {@link Db}
   *
   * @author Justin Ryan Uy
   * @param name Username
   */
  public async login(name: string) {
    this.user.next(
      (
        (await this.db.select({
          query: "SELECT user_id FROM users WHERE name = ?",
          bindvalues: [name],
        })) as Array<{ user_id: number }>
      )[0].user_id,
    );
  }

  /**
   * Logs out the current user
   *
   * @author Justin Ryan Uy
   */
  public logout() {
    this.user.next(undefined);
  }
}
