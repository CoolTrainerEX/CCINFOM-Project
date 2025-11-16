import { Component, input } from "@angular/core";
import { FontAwesomeModule } from "@fortawesome/angular-fontawesome";
import { LeaderboardEntry } from "../db/entry/leaderboard-entry";
import {
  faBolt,
  faChartSimple,
  faRulerHorizontal,
  faShoePrints,
} from "@fortawesome/free-solid-svg-icons";
import { DatePipe } from "@angular/common";

@Component({
  selector: "app-stats",
  imports: [DatePipe, FontAwesomeModule],
  templateUrl: "./stats.html",
  styleUrl: "./stats.css",
})
export class Stats {
  /**
   * List to display
   *
   * @author Justin Ryan Uy
   */
  public readonly list = input.required<LeaderboardEntry[]>();

  public readonly faChartSimple = faChartSimple;
  public readonly faRulerHorizontal = faRulerHorizontal;
  public readonly faBolt = faBolt;
  public readonly faShoePrints = faShoePrints;

  public tab: LeaderboardEntry["metric"] = "DISTANCE";

  public get filterList() {
    return this.list().filter((value) => value.metric === this.tab);
  }
}
