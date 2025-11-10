import { Component, Input } from "@angular/core";
import { LocationEntry } from "../../db/entry/location-entry";

@Component({
  selector: "app-locations-list",
  imports: [],
  templateUrl: "./locations-list.html",
  styleUrl: "./locations-list.css",
})
export class LocationsList {
  @Input({ required: true }) public list!: LocationEntry[];
  a() {
    console.log(this.list[0].route);
  }
}
