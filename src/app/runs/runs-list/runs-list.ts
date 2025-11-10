import { Component, Input } from "@angular/core";
import { RunEntry } from "../../db/entry/run-entry";

@Component({
  selector: "app-runs-list",
  imports: [],
  templateUrl: "./runs-list.html",
  styleUrl: "./runs-list.css",
})
export class RunsList {
  @Input({ required: true }) public list!: RunEntry[];
}
