import { Component } from "@angular/core";
import { Stats } from "../../stats/stats";
import { RunsList } from "../../runs/runs-list/runs-list";
import { Db } from "../../db/db";
import { RunEntry } from "../../db/entry/run-entry";
import { Session } from "../../session";

@Component({
  selector: "app-home",
  imports: [RunsList, Stats],
  templateUrl: "./home.html",
  styleUrl: "./home.css",
})
export class Home {
  public runsList!: RunEntry[];

  public constructor(
    private readonly db: Db,
    private readonly session: Session,
  ) {
    session.user.subscribe((value) => {
      db.read({
        entry: RunEntry,
        clause:
          "WHERE runs.user_id = ? AND date BETWEEN DATE_SUB(NOW(), INTERVAL 7 DAY) AND NOW()",
        bindValues: [value!.id],
      }).then((value) => (this.runsList = value));
    });
  }
}
