import { inject } from "@angular/core";
import { CanActivateFn, Router } from "@angular/router";
import { Session } from "./session";

export const authGuard: CanActivateFn = (route, state) => {
  return inject(Session).isLoggedIn() || inject(Router).parseUrl("login");
};
