import { Component } from "@angular/core";
import { List } from "../../list/list";
import { Stats } from "../../stats/stats";

@Component({
  selector: "app-home",
  imports: [List, Stats],
  templateUrl: "./home.html",
  styleUrl: "./home.css",
})
export class Home {}
