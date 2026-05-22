import { Injectable } from '@angular/core';
import { of, Observable } from 'rxjs';
import { delay } from 'rxjs/operators';

export type UserRole = 'Admin' | 'General User';
export type UserStatus = 'Active' | 'Inactive';

export interface UserRecord {
  id: string;
  username: string;
  fullName: string;
  email: string;
  role: UserRole;
  status: UserStatus;
  createdAt: string;
}

export interface DashboardStats {
  totalUsers: number;
  activeUsers: number;
  adminUsers: number;
  generalUsers: number;
}

export interface ActivityItem {
  id: string;
  title: string;
  detail: string;
  time: string;
  type: 'success' | 'warning' | 'info';
}

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private users: UserRecord[] = [
    {
      id: 'u-001',
      username: 'jdoe',
      fullName: 'Jane Doe',
      email: 'jane.doe@example.com',
      role: 'Admin',
      status: 'Active',
      createdAt: '2026-03-15',
    },
    {
      id: 'u-002',
      username: 'mscott',
      fullName: 'Michael Scott',
      email: 'michael.scott@example.com',
      role: 'General User',
      status: 'Active',
      createdAt: '2026-02-28',
    },
    {
      id: 'u-003',
      username: 'pam',
      fullName: 'Pam Beesly',
      email: 'pam.beesly@example.com',
      role: 'General User',
      status: 'Inactive',
      createdAt: '2026-04-01',
    },
    {
      id: 'u-004',
      username: 'dwight',
      fullName: 'Dwight Schrute',
      email: 'dwight.schrute@example.com',
      role: 'Admin',
      status: 'Active',
      createdAt: '2026-01-12',
    },
    {
      id: 'u-005',
      username: 'jim',
      fullName: 'Jim Halpert',
      email: 'jim.halpert@example.com',
      role: 'General User',
      status: 'Active',
      createdAt: '2026-05-08',
    },
  ];

  getDashboardStats(): Observable<DashboardStats> {
    const totalUsers = this.users.length;
    const activeUsers = this.users.filter((user) => user.status === 'Active').length;
    const adminUsers = this.users.filter((user) => user.role === 'Admin').length;
    const generalUsers = this.users.filter((user) => user.role === 'General User').length;

    return of({
      totalUsers,
      activeUsers,
      adminUsers,
      generalUsers,
    }).pipe(delay(650));
  }

  getRecentActivity(): Observable<ActivityItem[]> {
    const activities: ActivityItem[] = [
      {
        id: 'a-001',
        title: 'New user created',
        detail: 'New General User account created for pam.beesly@example.com.',
        time: '2 hours ago',
        type: 'success',
      },
      {
        id: 'a-002',
        title: 'Admin signed in',
        detail: 'Jane Doe signed in from a trusted device.',
        time: '3 hours ago',
        type: 'info',
      },
      {
        id: 'a-003',
        title: 'User deactivated',
        detail: 'Pam Beesly was set to inactive by an administrator.',
        time: '5 hours ago',
        type: 'warning',
      },
    ];

    return of(activities).pipe(delay(700));
  }

  getUsers(filterText = ''): Observable<UserRecord[]> {
    const normalizedFilter = filterText.trim().toLowerCase();
    const filtered = this.users.filter((user) => {
      const searchable = `${user.username} ${user.fullName} ${user.email} ${user.role} ${user.status}`.toLowerCase();
      return searchable.includes(normalizedFilter);
    });

    return of(filtered).pipe(delay(750));
  }

  createUser(user: Omit<UserRecord, 'id' | 'createdAt'>): Observable<UserRecord> {
    const newUser: UserRecord = {
      ...user,
      id: `u-${Math.floor(Math.random() * 900 + 100)}`,
      createdAt: new Date().toISOString().slice(0, 10),
    };
    this.users = [newUser, ...this.users];
    return of(newUser).pipe(delay(600));
  }

  updateUser(id: string, changes: Partial<Omit<UserRecord, 'id' | 'createdAt'>>): Observable<UserRecord> {
    this.users = this.users.map((user) => (user.id === id ? { ...user, ...changes } : user));
    const updated = this.users.find((user) => user.id === id)!;
    return of(updated).pipe(delay(600));
  }

  deleteUser(id: string): Observable<boolean> {
    this.users = this.users.filter((user) => user.id !== id);
    return of(true).pipe(delay(500));
  }
}
