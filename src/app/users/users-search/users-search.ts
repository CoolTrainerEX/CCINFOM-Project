import { Component, Input, OnInit } from "@angular/core";
import { Search, SearchQuery } from "../../search/search";
import { UsersList } from "../users-list/users-list";
import { UserEntry } from "../../db/entry/user-entry";
import { Query } from "../../db/query";

@Component({
  selector: "app-users-search",
  imports: [Search, UsersList],
  templateUrl: "./users-search.html",
  styleUrl: "./users-search.css",
})
export class UsersSearch implements OnInit {
  @Input({ required: true }) public query!: Omit<Query<UserEntry>, "entry">;

  public searchQuery!: SearchQuery<UserEntry>;

  public results: UserEntry[] = [];

  public ngOnInit() {
    this.searchQuery = {
      ...this.query,
      entry: UserEntry,
      clause: (this.query.clause
        ? this.query.clause + " AND users.name LIKE ?"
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
