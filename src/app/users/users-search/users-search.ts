import { Component, computed, input, Signal } from "@angular/core";
import { Search, SearchQuery } from "../../search/search";
import { UsersList } from "../users-list/users-list";
import { UserEntry } from "../../db/entry/user-entry";
import { Query } from "../../db/query";
import { faMagnifyingGlass } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeModule } from "@fortawesome/angular-fontawesome";

@Component({
  selector: "app-users-search",
  imports: [Search, UsersList, FontAwesomeModule],
  templateUrl: "./users-search.html",
  styleUrl: "./users-search.css",
})
export class UsersSearch {
  /**
   * Query to insert search into
   *
   * @author Justin Ryan Uy
   */
  public readonly query = input.required<Omit<Query<UserEntry>, "entry">>();

  public readonly searchQuery: Signal<SearchQuery<UserEntry>> = computed(
    () => ({
      ...this.query(),
      entry: UserEntry,
      clause: (this.query().clause
        ? this.query().clause + " AND routes.name LIKE ?"
        : "WHERE routes.name LIKE ?") as SearchQuery<UserEntry>["clause"],
    }),
  );

  public results: UserEntry[] = [];

  public readonly faMagnifyingGlass = faMagnifyingGlass;

  /**
   * Sets the {@link UsersList} to the search result
   *
   * @private
   * @author Justin Ryan Uy
   * @param results Results to set
   */
  public search(results: UserEntry[]) {
    this.results = results;
  }
}
