import { Component } from "@angular/core";
import { ActivatedRoute } from "@angular/router";
import { RouteEntry } from "../../db/entry/route-entry";
import { Db } from "../../db/db";

@Component({
  selector: "app-route",
  imports: [],
  templateUrl: "./route.html",
  styleUrl: "./route.css",
})
export class Route {
  public entry!: RouteEntry;

  public constructor(
    private readonly route: ActivatedRoute,
    private readonly db: Db,
  ) {
    route.params.subscribe(
      async (value) =>
        (this.entry = (
          await db.read({
            entry: RouteEntry,
            clause: "WHERE routes.id = ?",
            bindValues: [value],
          })
        )[0]),
    );
  }
}
