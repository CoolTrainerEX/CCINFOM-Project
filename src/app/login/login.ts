import { Component } from "@angular/core";
import { Session } from "../session";
import { Db } from "../db/db";

@Component({
  selector: "app-login",
  imports: [],
  templateUrl: "./login.html",
  styleUrl: "./login.css",
})
export class Login {
  public constructor(
    private readonly session: Session,
    private readonly db: Db,
  ) {
    session.login("user", "password");
  }
}
