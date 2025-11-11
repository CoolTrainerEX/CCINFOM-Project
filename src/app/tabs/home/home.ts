import { Component } from "@angular/core";
import { Stats } from "../../stats/stats";
import { RunsList } from "../../runs/runs-list/runs-list";
import { Db } from "../../db/db";
import { RunEntry } from "../../db/entry/run-entry";
import { Session } from "../../session";
import { RouteEntry } from "../../db/entry/route-entry";
import { UserEntry } from "../../db/entry/user-entry";
import { RoutesList } from "../../routes/routes-list/routes-list";
import { UsersList } from "../../users/users-list/users-list";

@Component({
  selector: "app-home",
  imports: [RunsList, Stats, RoutesList, UsersList],
  templateUrl: "./home.html",
  styleUrl: "./home.css",
})
export class Home {
  public runsList!: RunEntry[];
  public routesList!: RouteEntry[];
  public usersList!: UserEntry[];

  constructor(
    private readonly db: Db,
    private readonly session: Session,
  ) {
    session.user.subscribe((value) => {
      console.log("a");
      db.read({
        entry: RunEntry,
        clause: "WHERE user_id = ?",
        bindValues: [value!.id],
      }).then((value) => (this.runsList = value));

      db.read({
        entry: RouteEntry,
        clause: "WHERE user_id = ?",
        bindValues: [value!.id],
      }).then((value) => (this.routesList = value));

      db.read({
        entry: UserEntry,
      }).then((value) => (this.usersList = value));
      console.log("s");
    });
  }
}
