import { Injectable } from '@angular/core';

export interface LoginCredentials {
  username: string;
  password: string;
  role: 'Admin' | 'General User';
}

export interface AuthUser {
  username: string;
  role: 'Admin' | 'General User';
  token: string;
  loggedInAt: string;
}

@Injectable({
  providedIn: 'root',
})
export class Auth {
  login(credentials: LoginCredentials): Promise<AuthUser> {
    return new Promise<AuthUser>((resolve, reject) => {
      const { username, password, role } = credentials;

      setTimeout(() => {
        if (!username?.trim() || !password || !role) {
          reject(new Error('All fields are required.'));
          return;
        }

        resolve({
          username: username.trim(),
          role,
          token: 'mploychek-admin-portal-demo-token',
          loggedInAt: new Date().toISOString(),
        });
      }, 1100);
    });
  }

  getUser(): AuthUser | null {
    const stored = localStorage.getItem('mploychek-user');
    if (!stored) {
      return null;
    }

    try {
      return JSON.parse(stored) as AuthUser;
    } catch {
      return null;
    }
  }

  logout(): void {
    localStorage.removeItem('mploychek-user');
  }
}
