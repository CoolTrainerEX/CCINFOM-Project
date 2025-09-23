import { Routes } from "@angular/router";
import { Home } from "./tabs/home/home";
import { Run } from "./tabs/run/run";
import { Social } from "./tabs/social/social";
import { Profile } from "./tabs/profile/profile";
import { User } from "./users/user/user";
import { Route } from "./routes/route/route";

export const routes: Routes = [
  {
    path: "",
    component: Home,
  },
  {
    path: "run",
    component: Run,
  },
  {
    path: "social",
    component: Social,
  },
  {
    path: "profile",
    component: Profile,
  },
  {
    path: "users/:id",
    component: User,
  },
  {
    path: "routes/:id",
    component: Route,
  },
];
