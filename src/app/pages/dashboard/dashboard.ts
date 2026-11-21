
import { Component, inject, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { DashboardService } from '../../services/dashboard.service';

@Component({
  selector: 'app-dashboard',
  imports: [RouterLink],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard implements OnInit {
  private authService = inject(AuthService);
  private dashboardService = inject(DashboardService);
  private router = inject(Router);

  stats: any = null;
  errorMessage = '';

  ngOnInit(): void {
    this.dashboardService.getStats().subscribe({
      next: (response) => {
        this.stats = response;
        console.log('Dashboard statistics:', response);
      },
      error: (error) => {
        console.error('Dashboard error:', error);
        this.errorMessage = 'Could not load dashboard statistics.';
      }
    });
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
