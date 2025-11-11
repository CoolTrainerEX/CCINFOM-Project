import { Component, Input } from "@angular/core";
import { RunEntry } from "../../db/entry/run-entry";
import { AsyncPipe, DatePipe } from "@angular/common";
import { RouterLink } from "@angular/router";
import {
  faBolt,
  faClock,
  faHeart,
  faPersonRunning,
  faShoePrints,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeModule } from "@fortawesome/angular-fontawesome";
import { Db } from "../../db/db";

@Component({
  selector: "app-runs-list",
  imports: [AsyncPipe, DatePipe, RouterLink, FontAwesomeModule],
  templateUrl: "./runs-list.html",
  styleUrl: "./runs-list.css",
})
export class RunsList {
  /**
   * List to display
   *
   * @author Justin Ryan Uy
   */
  @Input({ required: true }) public list!: RunEntry[];

  public readonly faPersonRunning = faPersonRunning;
  public readonly faClock = faClock;
  public readonly faBolt = faBolt;
  public readonly faShoePrints = faShoePrints;
  public readonly faHeart = faHeart;

  public constructor(private readonly db: Db) {}

  /**
   * Gets the name of the {@link RunEntry} route
   *
   * @author Justin Ryan Uy
   * @param run Run to get route name
   * @returns Route name
   */
  public async getRouteName(run: RunEntry) {
    return (await run.getRoute(this.db)).name!;
  }
}
