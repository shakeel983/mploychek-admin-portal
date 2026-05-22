import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatDialogModule } from '@angular/material/dialog';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { MatTableModule } from '@angular/material/table';
import { MatBadgeModule } from '@angular/material/badge';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatDividerModule } from '@angular/material/divider';
import { UserRecord, UserService } from '../../services/user.service';
import { UserFormDialog } from './user-form-dialog';
import { ConfirmDeleteDialog } from './confirm-delete-dialog';

@Component({
  selector: 'app-admin-panel',
  standalone: true,
  imports: [
    CommonModule,
    MatToolbarModule,
    MatIconModule,
    MatButtonModule,
    MatCardModule,
    MatInputModule,
    MatFormFieldModule,
    MatSelectModule,
    MatDialogModule,
    MatSnackBarModule,
    MatTableModule,
    MatBadgeModule,
    MatProgressSpinnerModule,
    MatDividerModule,
  ],
  templateUrl: './admin-panel.html',
  styleUrls: ['./admin-panel.css'],
})
export class AdminPanel implements OnInit {
  loading = false;
  searchValue = '';
  displayedColumns = ['username', 'fullName', 'email', 'role', 'status', 'actions'];
  dataSource = new MatTableDataSource<UserRecord>([]);

  constructor(
    private userService: UserService,
    private dialog: MatDialog,
    private snackBar: MatSnackBar
  ) {
    this.dataSource.filterPredicate = (data, filter) => {
      const searchString = `${data.username} ${data.fullName} ${data.email} ${data.role} ${data.status}`.toLowerCase();
      return searchString.includes(filter);
    };
  }

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers(): void {
    this.loading = true;
    this.userService.getUsers(this.searchValue).subscribe((users) => {
      this.dataSource.data = users;
      this.loading = false;
    });
  }

  applyFilter(event: Event): void {
    const value = (event.target as HTMLInputElement).value.trim().toLowerCase();
    this.searchValue = value;
    this.dataSource.filter = value;
  }

  clearSearch(): void {
    this.searchValue = '';
    this.dataSource.filter = '';
    this.loadUsers();
  }

  openCreateDialog(): void {
    const dialogRef = this.dialog.open(UserFormDialog, {
      width: '520px',
      data: {
        title: 'Create User',
      },
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (!result) {
        return;
      }
      this.loading = true;
      this.userService.createUser(result).subscribe(() => {
        this.showMessage('User created successfully.');
        this.loadUsers();
      });
    });
  }

  openEditDialog(record: UserRecord): void {
    const dialogRef = this.dialog.open(UserFormDialog, {
      width: '520px',
      data: {
        title: 'Edit User',
        user: record,
      },
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (!result) {
        return;
      }
      this.loading = true;
      this.userService.updateUser(record.id, result).subscribe(() => {
        this.showMessage('User updated successfully.');
        this.loadUsers();
      });
    });
  }

  confirmDelete(record: UserRecord): void {
    const dialogRef = this.dialog.open(ConfirmDeleteDialog, {
      width: '420px',
      data: { username: record.username },
    });

    dialogRef.afterClosed().subscribe((confirmed) => {
      if (!confirmed) {
        return;
      }
      this.loading = true;
      this.userService.deleteUser(record.id).subscribe(() => {
        this.showMessage('User deleted successfully.');
        this.loadUsers();
      });
    });
  }

  private showMessage(message: string): void {
    this.snackBar.open(message, 'Close', {
      duration: 3200,
      panelClass: ['snackbar-dark'],
    });
  }
}
