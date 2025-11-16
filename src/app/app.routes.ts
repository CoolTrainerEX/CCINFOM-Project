import { Routes } from "@angular/router";
import { Home } from "./tabs/home/home";
import { Run } from "./tabs/run/run";
import { Social } from "./tabs/social/social";
import { Profile } from "./tabs/profile/profile";
import { User } from "./users/user/user";
import { Route } from "./routes/route/route";
import { Login } from "./login/login";
import { authGuard } from "./auth-guard";
import { RouteCustom } from "./routes/route-custom/route-custom";

export const routes: Routes = [
  {
    path: "",
    component: Home,
    canActivate: [authGuard],
  },
  {
    path: "run",
    component: Run,
    canActivate: [authGuard],
  },
  {
    path: "social",
    component: Social,
    canActivate: [authGuard],
  },
  {
    path: "profile",
    component: Profile,
    // canActivate: [authGuard],
  },
  {
    path: "user/:id",
    component: User,
    canActivate: [authGuard],
  },
  {
    path: "route/custom",
    component: RouteCustom,
    canActivate: [authGuard],
  },
  {
    path: "route/:id",
    component: Route,
    canActivate: [authGuard],
  },
  {
    path: "login",
    component: Login,
  },
  {
    path: "**",
    redirectTo: "",
  },
];
