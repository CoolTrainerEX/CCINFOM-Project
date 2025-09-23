import { Component } from "@angular/core";
import { RouterLink, RouterOutlet } from "@angular/router";
import { invoke } from "@tauri-apps/api/core";
import { FontAwesomeModule } from "@fortawesome/angular-fontawesome";
import { faBars, faUser } from "@fortawesome/free-solid-svg-icons";
import { Tab } from "./tabs/tab";

@Component({
  selector: "app-root",
  imports: [RouterOutlet, FontAwesomeModule, RouterLink],
  templateUrl: "./app.component.html",
  styleUrl: "./app.component.css",
})
export class AppComponent {
  public readonly faBars = faBars;
  public readonly faUser = faUser;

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

  // greetingMessage = "";

  // greet(event: SubmitEvent, name: string): void {
  //   event.preventDefault();

  //   // Learn more about Tauri commands at https://tauri.app/develop/calling-rust/
  //   invoke<string>("greet", { name }).then((text) => {
  //     this.greetingMessage = text;
  //   });
  // }
}
