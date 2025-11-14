import { Component, input, OnInit } from "@angular/core";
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
export class UsersSearch implements OnInit {
  /**
   * Query to insert search into
   *
   * @author Justin Ryan Uy
   */
  public readonly query = input.required<Omit<Query<UserEntry>, "entry">>();

  public searchQuery!: SearchQuery<UserEntry>;
  public results: UserEntry[] = [];

  public readonly faMagnifyingGlass = faMagnifyingGlass;

  public ngOnInit() {
    this.searchQuery = {
      ...this.query,
      entry: UserEntry,
      clause: (this.query().clause
        ? this.query().clause + " AND users.name LIKE ?"
        : "WHERE users.name LIKE ?") as typeof this.searchQuery.clause,
    };
  }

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
