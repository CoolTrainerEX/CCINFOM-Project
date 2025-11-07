import { Component, Input } from "@angular/core";
import { Db } from "../db/db";
import { FormControl, ReactiveFormsModule } from "@angular/forms";
import { faMagnifyingGlass } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeModule } from "@fortawesome/angular-fontawesome";
import { EntryClass } from "../db/entry/entry";

@Component({
  selector: "app-search",
  imports: [ReactiveFormsModule, FontAwesomeModule],
  templateUrl: "./search.html",
  styleUrl: "./search.css",
})
export class Search {
  /**
   * Search bar input
   *
   * @autho Justin Ryan Uy
   */
  public readonly search = new FormControl();

  @Input({ required: true }) entry!: EntryClass;
  @Input({ required: true }) clause!: `WHERE ${string}`;

  public readonly faMagnifyingGlass = faMagnifyingGlass;

  public constructor(private readonly db: Db) {}
}
