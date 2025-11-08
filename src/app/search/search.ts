import { Component, Input, output } from "@angular/core";
import { Db } from "../db/db";
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from "@angular/forms";
import { faMagnifyingGlass } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeModule } from "@fortawesome/angular-fontawesome";
import { Query } from "../db/query";

@Component({
  selector: "app-search",
  imports: [ReactiveFormsModule, FontAwesomeModule],
  templateUrl: "./search.html",
  styleUrl: "./search.css",
})
export class Search<T> {
  public readonly faMagnifyingGlass = faMagnifyingGlass;
  @Input({ required: true }) public query!: Query<T>;
  public readonly searchResultEvent = output<T[]>();
  public readonly searchForm = new FormGroup({
    search: new FormControl("", Validators.required),
  });

  public constructor(private readonly db: Db) {}

  public async search() {
    if (this.searchForm.valid)
      this.searchResultEvent.emit(await this.db.read(this.query));
  }
}
