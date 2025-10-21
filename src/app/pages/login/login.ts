import { Component, inject } from '@angular/core';
import { ApiService } from '../../services/api.service';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.scss'
})
export class Login {
  api = inject(ApiService);
  email = '';
  password = '';

  constructor(private auth: AuthService, private router: Router) {}

  async login() {
    const result = await this.auth.signIn(this.email, this.password);
    console.log(result);
    
    if (result) {
      this.router.navigate(['/home']);
    }
  }

  async loginWithGoogle() {
    await this.auth.signInWithGoogle();
    this.router.navigate(['/home']);
  }
}
