import { Component, computed } from "@angular/core";
import { UsersSearch } from "../../users/users-search/users-search";
import { Leaderboard } from "../../leaderboard/leaderboard";
import { Db } from "../../db/db";
import { Session } from "../../session";
import { LeaderboardEntry } from "../../db/entry/leaderboard-entry";
import { AsyncPipe } from "@angular/common";

@Component({
  selector: "app-social",
  imports: [Leaderboard, UsersSearch, AsyncPipe],
  templateUrl: "./social.html",
  styleUrl: "./social.css",
})
export class Social {
  public readonly overallLeaderboard;
  public readonly followingLeaderboard;
  public tab: "overall" | "following" = "overall";

  public constructor(
    private readonly db: Db,
    private readonly session: Session,
  ) {
    this.overallLeaderboard = db.read({
      entry: LeaderboardEntry,
      clause:
        "WHERE leaderboards.date = CURDATE() ORDER BY leaderboards.value DESC",
    });

    this.followingLeaderboard = computed(() =>
      db.read({
        entry: LeaderboardEntry,
        clause:
          "WHERE leaderboards.date = CURDATE() AND leaderboards.user_id IN (SELECT f.follow_id FROM followings f WHERE f.user_id = ?) ORDER BY leaderboards.value DESC",
        bindValues: [session.user()?.id],
      }),
    );
  }

  public get leaderboard() {
    switch (this.tab) {
      case "overall":
        return this.overallLeaderboard;
      case "following":
        return this.followingLeaderboard();
    }
  }
}
