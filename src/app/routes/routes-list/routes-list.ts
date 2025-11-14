import { booleanAttribute, Component, input } from "@angular/core";
import { RouteEntry } from "../../db/entry/route-entry";
import { RouterLink } from "@angular/router";
import { FontAwesomeModule } from "@fortawesome/angular-fontawesome";
import {
  faMap,
  faRuler,
  faRulerHorizontal,
} from "@fortawesome/free-solid-svg-icons";

@Component({
  selector: "app-routes-list",
  imports: [RouterLink, FontAwesomeModule],
  templateUrl: "./routes-list.html",
  styleUrl: "./routes-list.css",
})
export class RoutesList {
  /**
   * List to display
   *
   * @author Justin Ryan Uy
   */
  public readonly list = input.required<RouteEntry[]>();

  /**
   * Styles the list for search
   *
   * @author Justin Ryan Uy
   */
  public readonly search = input(false, { transform: booleanAttribute });

  public readonly faMap = faMap;
  public readonly faRulerHorizontal = faRulerHorizontal;
}
