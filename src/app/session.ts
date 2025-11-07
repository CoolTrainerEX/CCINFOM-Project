import { Injectable } from "@angular/core";
import { BehaviorSubject, Observable } from "rxjs";
import { Db } from "./db/db";
import { UserEntry } from "./db/entry/user-entry";
import { Router } from "@angular/router";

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
   * Current active `user`
   *
   * @author Justin Ryan Uy
   */
  #user = new BehaviorSubject<UserEntry | undefined>(undefined);

  public constructor(
    private readonly router: Router,
    private readonly db: Db,
  ) {}

  /**
   * Gets the active {@link user}
   *
   * @author Justin Ryan Uy
   */
  public get user(): Observable<UserEntry | undefined> {
    return this.#user;
  }

  /**
   * Logs the {@link user} in by getting the `user` from {@link Db}
   *
   * @author Justin Ryan Uy
   * @param name Username
   * @param password Password
   * @returns `boolean` value if `user` is found
   */
  public async login(name: string, password: string) {
    const [user] = await this.db.read({
      entry: UserEntry,
      clause: "WHERE name = ? AND password = ?",
      bindValues: [name, password],
    });

    if (user) this.#user.next(user);
    return !!user;
  }

  /**
   * Logs out the current {@link user}
   *
   * @author Justin Ryan Uy
   */
  public logout() {
    this.#user.next(undefined);
    this.router.navigate(["login"]);
  }

  /**
   * Checks if there is an active {@link user}
   *
   * @author Justin Ryan Uy
   * @returns `boolean` value if {@link user} is logged in
   */
  public isLoggedIn() {
    return !!this.#user.getValue();
  }
}
