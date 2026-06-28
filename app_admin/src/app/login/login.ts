import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Authentication } from '../services/authentication';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {

  credentials = {
    email: '',
    password: ''
  };

  constructor(
    private authentication: Authentication,
    private router: Router
  ) {}

  onSubmit(): void {
    this.authentication.login(this.credentials).subscribe({
      next: (data) => {
       this.authentication.saveToken(data.token);
       this.router.navigateByUrl('/trips');
},
      error: () => {
        alert('Login failed.');
      }
    });
  }
}