import { Component, input } from "@angular/core";
import { RunEntry } from "../../db/entry/run-entry";
import { DatePipe } from "@angular/common";
import { RouterLink } from "@angular/router";
import {
  faBolt,
  faClock,
  faHeart,
  faPersonRunning,
  faShoePrints,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeModule } from "@fortawesome/angular-fontawesome";

@Component({
  selector: "app-runs-list",
  imports: [DatePipe, RouterLink, FontAwesomeModule],
  templateUrl: "./runs-list.html",
  styleUrl: "./runs-list.css",
})
export class RunsList {
  /**
   * List to display
   *
   * @author Justin Ryan Uy
   */
  public readonly list = input.required<RunEntry[]>();

  public readonly faPersonRunning = faPersonRunning;
  public readonly faClock = faClock;
  public readonly faBolt = faBolt;
  public readonly faShoePrints = faShoePrints;
  public readonly faHeart = faHeart;
}
