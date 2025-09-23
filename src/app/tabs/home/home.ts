import { Component } from "@angular/core";
import { Stats } from "../../stats/stats";
import { RunsList } from "../../runs/runs-list/runs-list";

@Component({
  selector: "app-home",
  imports: [RunsList, Stats],
  templateUrl: "./home.html",
  styleUrl: "./home.css",
})
export class Home {}
