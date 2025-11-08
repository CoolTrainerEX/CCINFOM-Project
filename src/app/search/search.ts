import { Component, Input, OnInit, output } from "@angular/core";
import { Db } from "../db/db";
import { FormControl, ReactiveFormsModule, Validators } from "@angular/forms";
import { faMagnifyingGlass } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeModule } from "@fortawesome/angular-fontawesome";
import { Query } from "../db/query";

export type SearchQuery<T = unknown> = Omit<Query<T>, "clause"> & {
  clause?: `WHERE ${string} LIKE ?`;
};

@Component({
  selector: "app-search",
  imports: [ReactiveFormsModule, FontAwesomeModule],
  templateUrl: "./search.html",
  styleUrl: "./search.css",
})
export class Search<T> implements OnInit {
  public readonly faMagnifyingGlass = faMagnifyingGlass;
  @Input({ required: true }) public query!: SearchQuery<T>;
  public readonly searchResultEvent = output<T[]>();
  public readonly searchInput = new FormControl("", Validators.required);

  public constructor(private readonly db: Db) {}

  ngOnInit(): void {
    this.query.bindValues?.push("");
  }

  public async search() {
    if (this.searchInput.invalid) return;

    if (this.query.bindValues)
      this.query.bindValues[this.query.bindValues.length - 1] =
        `%${this.searchInput.value}%`;

    this.searchResultEvent.emit(await this.db.read(this.query));
  }
}
