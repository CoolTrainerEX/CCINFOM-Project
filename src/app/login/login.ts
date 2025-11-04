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

@Component({
  selector: "app-login",
  imports: [ReactiveFormsModule],
  templateUrl: "./login.html",
  styleUrls: ["./login.css"],
})
export class Login {
  public readonly loginForm = new FormGroup({
    name: new FormControl("", [Validators.required, Validators.email]),
    password: new FormControl("", Validators.required),
  });

  public readonly registerForm = new FormGroup({
    name: new FormControl("", [Validators.required, Validators.email]),
    password: new FormControl("", Validators.required),
    height: new FormControl("", Validators.required),
    weight: new FormControl("", Validators.required),
  });

  public tab = "login";

  public constructor(
    private readonly db: Db,
    private readonly session: Session,
    private readonly router: Router,
  ) {}

  public async login() {
    if (!this.loginForm.valid) {
      console.log("Invalid fields");
      return;
    }

    if (
      !(await this.session.login(
        this.loginForm.value.name!,
        this.loginForm.value.password!,
      ))
    ) {
      console.log("Invalid username or password");
      return;
    }

    console.log("Form submitted and user logged in:", this.loginForm.value);
    this.router.navigate([""]);
  }

  public async register() {
    if (!this.registerForm.valid) {
      console.log("Invalid fields");
      return;
    }

    await this.db.create(UserEntry, [this.registerForm.value as UserEntry]);
    this.loginForm.patchValue(this.registerForm.value);
    this.login();
  }
}
