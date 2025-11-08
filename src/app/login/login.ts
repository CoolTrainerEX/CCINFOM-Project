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
import { faKey, faUser } from "@fortawesome/free-solid-svg-icons";

@Component({
  selector: "app-login",
  imports: [ReactiveFormsModule, FontAwesomeModule],
  templateUrl: "./login.html",
  styleUrls: ["./login.css"],
})
export class Login {
  public readonly faUser = faUser;
  public readonly faKey = faKey;
  #tab = "login";
  public error?: Error;
  public readonly loginForm = new FormGroup({
    name: new FormControl("", [Validators.email, Validators.required]),
    password: new FormControl("", Validators.required),
  });

  public readonly registerForm = new FormGroup({
    name: new FormControl("", [Validators.email, Validators.required]),
    password: new FormControl("", Validators.required),
    height: new FormControl("", [Validators.required, Validators.min(0)]),
    weight: new FormControl("", [Validators.required, Validators.min(0)]),
  });

  public constructor(
    private readonly db: Db,
    private readonly session: Session,
    private readonly router: Router,
  ) {}

  /**
   * Logs the user in on form submit
   *
   * @author Ayesa Tullao
   * @returns `null`
   */
  public async login() {
    if (this.loginForm.invalid) {
      this.error = new Error("Invalid fields");
      return;
    }

    if (
      !(await this.session.login(
        this.loginForm.value.name!,
        this.loginForm.value.password!,
      ))
    ) {
      this.error = new Error("Invalid username or password");
      return;
    }

    this.router.navigate([""]);
  }

  /**
   * Registers the user account and logs in on form submit
   *
   * @author Justin Ryan Uy
   * @returns `null
   */
  public async register() {
    if (this.registerForm.invalid) {
      this.error = new Error("Invalid fields");
      return;
    }

    await this.db.create(UserEntry, [this.registerForm.value as UserEntry]);
    this.loginForm.patchValue(this.registerForm.value);
    this.login();
  }

  public get tab(): string {
    return this.#tab;
  }

  public set tab(v: string) {
    this.#tab = v;
    delete this.error;
  }
}
