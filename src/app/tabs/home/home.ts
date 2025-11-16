import { Component, computed } from "@angular/core";
import { Stats } from "../../stats/stats";
import { RunsList } from "../../runs/runs-list/runs-list";
import { Db } from "../../db/db";
import { RunEntry } from "../../db/entry/run-entry";
import { Session } from "../../session";
import { AsyncPipe } from "@angular/common";
import { LeaderboardEntry } from "../../db/entry/leaderboard-entry";

@Component({
  selector: "app-home",
  imports: [AsyncPipe, RunsList, Stats],
  templateUrl: "./home.html",
  styleUrl: "./home.css",
})
export class Home {
  public readonly userName = computed(() => this.session.user()?.name);

  public readonly runsList = computed(() =>
    this.db.read({
      entry: RunEntry,
      clause: "WHERE runs.user_id = ? ORDER BY runs.date DESC LIMIT 5",
      bindValues: [this.session.user()?.id],
    }),
  );

  public readonly stats = computed(async () =>
    (
      await Promise.all(
        ["DISTANCE", "CALORIES", "STEPS"].map((value) =>
          this.db.read({
            entry: LeaderboardEntry,
            clause:
              "WHERE leaderboards.user_id = ? AND leaderboards.metric = ? ORDER BY leaderboards.date DESC LIMIT 5",
            bindValues: [this.session.user()?.id, value],
          }),
        ),
      )
    ).flat(),
  );

  public constructor(
    private readonly db: Db,
    private readonly session: Session,
  ) {}
}
