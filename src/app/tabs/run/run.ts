import { Component, computed } from "@angular/core";
import { Db } from "../../db/db";
import { Session } from "../../session";
import { RunEntry } from "../../db/entry/run-entry";
import { RunsList } from "../../runs/runs-list/runs-list";
import { AsyncPipe } from "@angular/common";
import { RoutesSearch } from "../../routes/routes-search/routes-search";
import { faAngleUp, faPlus } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeModule } from "@fortawesome/angular-fontawesome";
import { RouterLink } from "@angular/router";

@Component({
  selector: "app-run",
  imports: [RunsList, RoutesSearch, AsyncPipe, FontAwesomeModule, RouterLink],
  templateUrl: "./run.html",
  styleUrl: "./run.css",
})
export class Run {
  public readonly faAngleUp = faAngleUp;
  public readonly faPlus = faPlus;

  public readonly runsList = computed(() =>
    this.db.read({
      entry: RunEntry,
      clause: "WHERE runs.user_id = ?",
      bindValues: [this.session.user()?.id],
    }),
  );

  public constructor(
    private readonly db: Db,
    private readonly session: Session,
  ) {}
}
