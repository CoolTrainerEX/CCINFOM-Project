import { booleanAttribute, Component, input, Input } from "@angular/core";
import { UserEntry } from "../../db/entry/user-entry";
import { FontAwesomeModule } from "@fortawesome/angular-fontawesome";
import { RouterLink } from "@angular/router";
import {
  faRulerVertical,
  faUser,
  faWeight,
  faWeightHanging,
} from "@fortawesome/free-solid-svg-icons";

@Component({
  selector: "app-users-list",
  imports: [RouterLink, FontAwesomeModule],
  templateUrl: "./users-list.html",
  styleUrl: "./users-list.css",
})
export class UsersList {
  /**
   * List to display
   *
   * @author Justin Ryan Uy
   */
  public list = input.required<UserEntry[]>();

  /**
   * Styles the list for search
   *
   * @author Justin Ryan Uy
   */
  public search = input(false, { transform: booleanAttribute });

  public readonly faUser = faUser;
  public readonly faRulerVertical = faRulerVertical;
  public readonly faWeightHanging = faWeightHanging;
}
