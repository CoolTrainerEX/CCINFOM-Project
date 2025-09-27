import { Injectable } from "@angular/core";
import { BehaviorSubject, Observable } from "rxjs";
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
   * Gets the active User
   *
   * @author Justin Ryan Uy
   */
  public get getUser(): Observable<User | undefined> {
    return this.user;
  }

  /**
   * Logs the user in by getting the user ID from {@link Db}
   *
   * @author Justin Ryan Uy
   * @param name Username
   * @returns Boolean value if user is found
   */
  public async login(name: string) {
    const [user] = (await (
      await this.db.getDb
    ).select("SELECT * FROM users WHERE name = ?", [name])) as User[];

    if (user) this.user.next(user);
    return !!user;
  }

  /**
   * Logs out the current user
   *
   * @author Justin Ryan Uy
   */
  public logout() {
    this.user.next(undefined);
  }

  /**
   * Checks if there is an active user
   *
   * @author Justin Ryan Uy
   * @returns Boolean value if user is logged in
   */
  public isLoggedIn() {
    return !!this.user.getValue();
  }
}
