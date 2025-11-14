import { Component, computed } from "@angular/core";
import { ActivatedRoute } from "@angular/router";
import { RouteEntry } from "../../db/entry/route-entry";
import { Db } from "../../db/db";
import { toSignal } from "@angular/core/rxjs-interop";
import { AsyncPipe } from "@angular/common";

@Component({
  selector: "app-route",
  imports: [AsyncPipe],
  templateUrl: "./route.html",
  styleUrl: "./route.css",
})
export class Route {
  public readonly entry;

  public constructor(
    private readonly route: ActivatedRoute,
    private readonly db: Db,
  ) {
    this.entry = computed(
      async () =>
        (
          await db.read({
            entry: RouteEntry,
            clause: "WHERE routes.id = ?",
            bindValues: [toSignal(route.params)()!["id"]],
          })
        )[0],
    );
  }
}
