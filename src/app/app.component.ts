import { Component } from "@angular/core";
import { RouterLink, RouterOutlet } from "@angular/router";
import { invoke } from "@tauri-apps/api/core";
import { FontAwesomeModule } from "@fortawesome/angular-fontawesome";
import { faBars, faUser } from "@fortawesome/free-solid-svg-icons";
import { Tab } from "./tabs/tab";
import { Session } from "./session";
import { UserEntry } from "./db/entry/user-entry";

@Component({
  selector: "app-root",
  imports: [RouterOutlet, FontAwesomeModule, RouterLink],
  templateUrl: "./app.component.html",
  styleUrl: "./app.component.css",
})
export class AppComponent {
  public readonly faBars = faBars;
  public readonly faUser = faUser;
  public user?: UserEntry;

  /**
   * List of `tabs`
   *
   * @private
   * @author Justin Ryan Uy
   * @see {@link Tab}
   */
  public readonly tabs: Tab[] = [
    { display: "Run", route: "run" },
    { display: "Social", route: "social" },
  ];

  /**
   * Constructor to initialize the current {@link user}
   *
   * @author Justin Ryan Uy
   * @param session Session service
   */
  public constructor(private readonly session: Session) {
    session.user.subscribe((value) => (this.user = value));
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
