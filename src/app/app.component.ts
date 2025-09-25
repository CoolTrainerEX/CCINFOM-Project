import { Component, OnInit } from "@angular/core";
import { RouterLink, RouterOutlet } from "@angular/router";
import { invoke } from "@tauri-apps/api/core";
import { FontAwesomeModule } from "@fortawesome/angular-fontawesome";
import { faBars, faUser } from "@fortawesome/free-solid-svg-icons";
import { Tab } from "./tabs/tab";
import { Session } from "./session";
import { Db } from "./db/db";

@Component({
  selector: "app-root",
  imports: [RouterOutlet, FontAwesomeModule, RouterLink],
  templateUrl: "./app.component.html",
  styleUrl: "./app.component.css",
})
export class AppComponent {
  public readonly faBars = faBars;
  public readonly faUser = faUser;
  public userId?: number;

  /**
   * List of tabs
   *
   * @private
   * @author Justin Ryan Uy
   */
  public readonly tabs: Tab[] = [
    { display: "Run", route: "run" },
    { display: "Social", route: "social" },
  ];

  /**
   * Constructor to initialize the current user
   *
   * @author Justin Ryan Uy
   * @param session Session service
   */
  public constructor(
    private readonly session: Session,
    private readonly db: Db,
  ) {
    session.getUserId.subscribe((value) => {
      this.userId = value;
    });

    session.login("a");
  }

  public a: User;

  public async ap() {
    this.a = await this.db.select({
      query: "SELECT user_id FROM users WHERE name = ?",
      bindvalues: ["a"],
    });
  }

  // greetingMessage = "";

  // greet(event: SubmitEvent, name: string): void {
  //   event.preventDefault();

  //   // Learn more about Tauri commands at https://tauri.app/develop/calling-rust/
  //   invoke<string>("greet", { name }).then((text) => {
  //     this.greetingMessage = text;
  //   });
  // }
}
