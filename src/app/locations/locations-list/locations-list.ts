import { Component, Input } from "@angular/core";
import { LocationEntry } from "../../db/entry/location-entry";

@Component({
  selector: "app-locations-list",
  imports: [],
  templateUrl: "./locations-list.html",
  styleUrl: "./locations-list.css",
})
export class LocationsList {
  /**
   * List to display
   *
   * @author Justin Ryan Uy
   */
  @Input({ required: true }) public list!: LocationEntry[];
}
