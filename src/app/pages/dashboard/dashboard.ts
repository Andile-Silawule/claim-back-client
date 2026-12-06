import {
  Component,
  inject,
  OnInit,
  ChangeDetectorRef
} from '@angular/core';

import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { DashboardService } from '../../services/dashboard.service';

interface DashboardStats {
  totalPurchases: number;
  activeWarranties: number;
  totalClaims: number;
  approvedClaims: number;
  pendingClaims: number;
}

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
  private cdr = inject(ChangeDetectorRef);

  stats: DashboardStats = {
    totalPurchases: 0,
    activeWarranties: 0,
    totalClaims: 0,
    approvedClaims: 0,
    pendingClaims: 0
  };

  errorMessage = '';

  ngOnInit(): void {
    this.loadDashboard();
  }

  loadDashboard(): void {
    this.errorMessage = '';

    this.dashboardService.getStats().subscribe({
      next: (response: DashboardStats) => {
        this.stats = response;
        this.cdr.markForCheck();
      },
      error: (error) => {
        console.error('Dashboard error:', error);
        this.errorMessage =
          'Could not load your dashboard information.';
        this.cdr.markForCheck();
      }
    });
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}