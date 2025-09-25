import { Component } from "@angular/core";
import { RouterLink, RouterOutlet } from "@angular/router";
import { invoke } from "@tauri-apps/api/core";
import { FontAwesomeModule } from "@fortawesome/angular-fontawesome";
import { faBars, faUser } from "@fortawesome/free-solid-svg-icons";
import { Tab } from "./tabs/tab";
import { Session } from "./session";
import { User } from "./db/result/user";

@Component({
  selector: "app-root",
  imports: [RouterOutlet, FontAwesomeModule, RouterLink],
  templateUrl: "./app.component.html",
  styleUrl: "./app.component.css",
})
export class AppComponent {
  public readonly faBars = faBars;
  public readonly faUser = faUser;
  public user?: User;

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
  public constructor(private readonly session: Session) {
    session.getUser.subscribe((value) => (this.user = value));
    session.getUser.subscribe((value) => console.log(value));
    session.login("a");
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
