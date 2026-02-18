import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-admin',
  standalone: false,
  templateUrl: './admin.component.html',
  styleUrls: ['./admin.component.css']
})
export class AdminComponent {
  email = '';
  password = '';
  error = '';
  loading = false;  // ✅ Added for UI

  private validAdmin = { email: 'admin@kce.com', password: 'admin123' };

  constructor(private router: Router) {}

  login() {
    this.loading = true;
    this.error = '';

    setTimeout(() => {
      if (this.email === this.validAdmin.email && this.password === this.validAdmin.password) {
        this.router.navigate(['/adminpage']);  
      } else {
        this.error = 'Invalid credentials! Use: admin@kce.com / admin123';
      }
      this.loading = false;
    }, 1200);
  }

  goBack() {
    this.router.navigate(['/']);
  }
}
