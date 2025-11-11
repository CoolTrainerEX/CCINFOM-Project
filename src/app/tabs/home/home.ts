import { Component } from "@angular/core";
import { Stats } from "../../stats/stats";
import { RunsList } from "../../runs/runs-list/runs-list";
import { Db } from "../../db/db";
import { RunEntry } from "../../db/entry/run-entry";

@Component({
  selector: "app-home",
  imports: [RunsList, Stats],
  templateUrl: "./home.html",
  styleUrl: "./home.css",
})
export class Home {
  public list!: RunEntry[];

  constructor(private readonly db: Db) {
    db.read({ entry: RunEntry }).then((value) => (this.list = value));
  }
}
