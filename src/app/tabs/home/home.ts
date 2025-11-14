import { Component, computed } from "@angular/core";
import { Stats } from "../../stats/stats";
import { RunsList } from "../../runs/runs-list/runs-list";
import { Db } from "../../db/db";
import { RunEntry } from "../../db/entry/run-entry";
import { Session } from "../../session";
import { AsyncPipe } from "@angular/common";

@Component({
  selector: "app-home",
  imports: [AsyncPipe, RunsList, Stats],
  templateUrl: "./home.html",
  styleUrl: "./home.css",
})
export class Home {
  public readonly runsList;

  public constructor(
    private readonly db: Db,
    private readonly session: Session,
  ) {
    this.runsList = computed(() =>
      db.read({
        entry: RunEntry,
        clause:
          "WHERE runs.user_id = ? AND date BETWEEN DATE_SUB(NOW(), INTERVAL 7 DAY) AND NOW()",
        bindValues: [session.user()?.id],
      }),
    );
  }
}
