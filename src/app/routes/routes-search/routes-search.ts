import { Component, input, OnInit } from "@angular/core";
import { Search, SearchQuery } from "../../search/search";
import { RoutesList } from "../routes-list/routes-list";
import { RouteEntry } from "../../db/entry/route-entry";
import { Query } from "../../db/query";
import { FontAwesomeModule } from "@fortawesome/angular-fontawesome";
import { faMagnifyingGlass } from "@fortawesome/free-solid-svg-icons";

@Component({
  selector: "app-routes-search",
  imports: [Search, RoutesList, FontAwesomeModule],
  templateUrl: "./routes-search.html",
  styleUrl: "./routes-search.css",
})
export class RoutesSearch implements OnInit {
  /**
   * Query to insert search into
   *
   * @author Justin Ryan Uy
   */
  public readonly query = input.required<Omit<Query<RouteEntry>, "entry">>();

  public searchQuery!: SearchQuery<RouteEntry>;
  public results: RouteEntry[] = [];

  public readonly faMagnifyingGlass = faMagnifyingGlass;

  public ngOnInit() {
    this.searchQuery = {
      ...this.query,
      entry: RouteEntry,
      clause: (this.query().clause
        ? this.query().clause + " AND routes.name LIKE ?"
        : "WHERE routes.name LIKE ?") as typeof this.searchQuery.clause,
    };
  }

  /**
   * Sets the {@link RoutesList} to the search result
   *
   * @private
   * @author Justin Ryan Uy
   * @param results Results to set
   */
  public search(results: RouteEntry[]) {
    this.results = results;
  }
}
