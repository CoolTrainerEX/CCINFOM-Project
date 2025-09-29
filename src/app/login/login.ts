import { Component } from "@angular/core";
import { Session } from "../session";

@Component({
  selector: "app-login",
  imports: [],
  templateUrl: "./login.html",
  styleUrl: "./login.css",
})
export class Login {
  public constructor(private readonly session: Session) {
    session.login("user", "password");
  }
}
