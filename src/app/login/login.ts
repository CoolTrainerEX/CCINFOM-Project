import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from "@angular/forms";
import { Router } from "@angular/router";
import { Session } from "../session";
import { Db } from "../db/db";
import { UserEntry } from "../db/entry/user-entry"; 

@Component({
  selector: "app-login",
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: "./login.html",
  styleUrls: ["./login.css"]
})
export class Login {
  loginForm = new FormGroup({
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', Validators.required)
  });

  constructor(
    private readonly session: Session,
    private readonly db: Db,
    private readonly router: Router
  ) {}

  async onSubmit() {
    if (this.loginForm.valid) {
      const { email, password } = this.loginForm.value;

      await this.db.create(UserEntry, [
        { name: email!, password: password!, height: 6, weight: 9 }
      ]);

      await this.session.login(email!, password!);

      console.log("Form submitted and user logged in:", this.loginForm.value);

      this.router.navigate(['/home']);
    } else {
      console.log("Form is invalid");
    }
  }
}
