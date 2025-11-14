import { Component, input } from "@angular/core";
import { LeaderboardEntry } from "../db/entry/leaderboard-entry";
import { FontAwesomeModule } from "@fortawesome/angular-fontawesome";
import {
  faBolt,
  faRulerHorizontal,
  faShoePrints,
} from "@fortawesome/free-solid-svg-icons";

@Component({
  selector: "app-leaderboard",
  imports: [FontAwesomeModule],
  templateUrl: "./leaderboard.html",
  styleUrl: "./leaderboard.css",
})
export class Leaderboard {
  /**
   * List to display
   *
   * @author Justin Ryan Uy
   */
  public readonly list = input.required<LeaderboardEntry[]>();

  public readonly faRulerHorizontal = faRulerHorizontal;
  public readonly faBolt = faBolt;
  public readonly faShoePrints = faShoePrints;

  public tab: LeaderboardEntry["metric"] = "DISTANCE";

  public filterList(metric: LeaderboardEntry["metric"]) {
    return this.list()
      .filter((value) => value.metric === metric)
      .sort((a, b) => b.value - a.value);
  }
}
