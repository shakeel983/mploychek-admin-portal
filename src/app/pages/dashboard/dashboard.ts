import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { forkJoin } from 'rxjs';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatListModule } from '@angular/material/list';
import { MatBadgeModule } from '@angular/material/badge';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatDividerModule } from '@angular/material/divider';
import { UserService, DashboardStats, ActivityItem, UserRecord } from '../../services/user.service';
import { Auth, AuthUser } from '../../services/auth';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    MatToolbarModule,
    MatIconModule,
    MatButtonModule,
    MatCardModule,
    MatListModule,
    MatBadgeModule,
    MatProgressSpinnerModule,
    MatDividerModule,
  ],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css'],
})
export class Dashboard implements OnInit {
  loading = true;
  stats: DashboardStats | null = null;
  recentActivity: ActivityItem[] = [];
  records: UserRecord[] = [];
  user: AuthUser | null = null;

  constructor(
    private auth: Auth,
    private userService: UserService,
    private router: Router
  ) {
    this.user = this.auth.getUser();
  }

  ngOnInit(): void {
    this.loadDashboard();
  }

  loadDashboard(): void {
    this.loading = true;

    forkJoin({
      stats: this.userService.getDashboardStats(),
      recentActivity: this.userService.getRecentActivity(),
      records: this.userService.getUsers(),
    }).subscribe({
      next: ({ stats, recentActivity, records }) => {
        this.stats = stats;
        this.recentActivity = recentActivity;
        this.records = records;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      },
    });
  }

  logout(): void {
    this.auth.logout();
    void this.router.navigate(['/login']);
  }
}
