import { Component, computed, input } from "@angular/core";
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
  public readonly list = input.required<LocationEntry[]>();
}
