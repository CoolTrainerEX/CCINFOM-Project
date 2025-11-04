import { Component } from "@angular/core";
import {
  ReactiveFormsModule,
  FormGroup,
  FormControl,
  Validators,
} from "@angular/forms";
import { Router } from "@angular/router";
import { Session } from "../session";

@Component({
  selector: "app-login",
  imports: [ReactiveFormsModule],
  templateUrl: "./login.html",
  styleUrls: ["./login.css"],
})
export class Login {
  public readonly loginForm = new FormGroup({
    email: new FormControl("", [Validators.required, Validators.email]),
    password: new FormControl("", Validators.required),
  });

  constructor(
    private readonly session: Session,
    private readonly router: Router,
  ) {}

  async onSubmit() {
    if (!this.loginForm.valid) {
      console.log("Form is invalid");
      return;
    }

    await this.session.login(
      this.loginForm.value.email!,
      this.loginForm.value.password!,
    );

    console.log("Form submitted and user logged in:", this.loginForm.value);

    this.router.navigate([""]);
  }
}
