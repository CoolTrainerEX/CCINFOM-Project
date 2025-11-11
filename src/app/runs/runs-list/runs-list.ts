import { Component, Input } from "@angular/core";
import { RunEntry } from "../../db/entry/run-entry";
import { DatePipe } from "@angular/common";
import { RouterLink } from "@angular/router";
import {
  faBolt,
  faClock,
  faHeart,
  faShoePrints,
} from "@fortawesome/free-solid-svg-icons";

@Component({
  selector: "app-runs-list",
  imports: [DatePipe, RouterLink],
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

  public readonly faClock = faClock;
  public readonly faBolt = faBolt;
  public readonly faShoePrints = faShoePrints;
  public readonly faHeart = faHeart;
}
