import { Component } from "@angular/core";
import {
  ReactiveFormsModule,
  FormGroup,
  FormControl,
  Validators,
} from "@angular/forms";
import { Router } from "@angular/router";
import { Session } from "../session";
import { Db } from "../db/db";
import { UserEntry } from "../db/entry/user-entry";
import { FontAwesomeModule } from "@fortawesome/angular-fontawesome";
import {
  faKey,
  faRulerVertical,
  faUser,
  faWeightHanging,
  faBolt
} from "@fortawesome/free-solid-svg-icons";

@Component({
  selector: "app-login",
  imports: [ReactiveFormsModule, FontAwesomeModule],
  templateUrl: "./login.html",
  styleUrls: ["./login.css"],
})
export class Login {
  public readonly faUser = faUser;
  public readonly faKey = faKey;
  public readonly faRulerVertical = faRulerVertical;
  public readonly faWeightHanging = faWeightHanging;
  public readonly faBolt = faBolt;

  #tab: "login" | "register" = "login";
  public error?: Error;

  public readonly loginForm = new FormGroup({
    name: new FormControl("", Validators.required),
    password: new FormControl("", Validators.required),
  });

  public readonly registerForm = new FormGroup({
    name: new FormControl("", Validators.required),
    password: new FormControl("", Validators.required),
    height: new FormControl(NaN, [Validators.required, Validators.min(0)]),
    weight: new FormControl(NaN, [Validators.required, Validators.min(0)]),
  });

  public constructor(
    private readonly db: Db,
    private readonly session: Session,
    private readonly router: Router,
  ) {}

  /**
   * Logs the user in on form submit
   *
   * @private
   * @author Ayesa Tullao
   * @returns `void`
   */
  public async login() {
    delete this.error;

    if (this.loginForm.invalid) {
      this.error = new Error("Invalid fields.");
      return;
    }

    if (
      !(await this.session.login(
        this.loginForm.value.name!,
        this.loginForm.value.password!,
      ))
    ) {
      this.loginForm.setErrors({ notFound: true });
      this.error = new Error("Invalid username or password.");
      return;
    }

    this.router.navigate([""]);
  }

  /**
   * Registers the user account and logs in on form submit
   *
   * @private
   * @author Justin Ryan Uy
   * @returns `void`
   */
  public async register() {
    delete this.error;

    if (this.registerForm.invalid) {
      this.error = new Error("Invalid fields.");
      return;
    }

    try {
      await this.db.create(UserEntry, [this.registerForm.value as UserEntry]);
    } catch (error) {
      this.registerForm.controls.name.setErrors({ nameExists: true });
      this.error = new Error("Username already exists.");
      return;
    }

    this.loginForm.patchValue(this.registerForm.value);
    this.login();
  }

  public get tab(): "login" | "register" {
    return this.#tab;
  }

  public set tab(v: "login" | "register") {
    this.#tab = v;
    delete this.error;
  }
}
