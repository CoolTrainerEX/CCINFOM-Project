import { Component, Input } from "@angular/core";
import { RouteEntry } from "../../db/entry/route-entry";
import { RouterLink } from "@angular/router";
import { FontAwesomeModule } from "@fortawesome/angular-fontawesome";
import {
  faMap,
  faRuler,
  faRulerHorizontal,
} from "@fortawesome/free-solid-svg-icons";
import { Db } from "../../db/db";
import { AsyncPipe } from "@angular/common";

@Component({
  selector: "app-routes-list",
  imports: [AsyncPipe, RouterLink, FontAwesomeModule],
  templateUrl: "./routes-list.html",
  styleUrl: "./routes-list.css",
})
export class RoutesList {
  /**
   * List to display
   *
   * @author Justin Ryan Uy
   */
  @Input({ required: true }) public list!: RouteEntry[];

  public readonly faMap = faMap;
  public readonly faRulerHorizontal = faRulerHorizontal;

  public constructor(private readonly db: Db) {}

  /**
   * Gets the name of the {@link RouteEntry} user
   *
   * @author Justin Ryan Uy
   * @param run Route to get user name
   * @returns User name
   */
  public async getUserName(route: RouteEntry) {
    return (await route.getUser(this.db)).name!;
  }
}
