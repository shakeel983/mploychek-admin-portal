import { CommonModule } from '@angular/common';
import { Component, Inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatDialogModule, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';

export interface ConfirmDeleteData {
  username: string;
}

@Component({
  standalone: true,
  imports: [CommonModule, MatDialogModule, MatButtonModule],
  template: `
    <h2 mat-dialog-title>Delete user</h2>
    <div mat-dialog-content>
      <p>Are you sure you want to delete <strong>{{ data.username }}</strong>?</p>
      <p>This action cannot be undone.</p>
    </div>
    <div mat-dialog-actions class="confirm-actions">
      <button mat-stroked-button type="button" (click)="close(false)">Cancel</button>
      <button mat-flat-button color="warn" type="button" (click)="close(true)">Delete</button>
    </div>
  `,
  styles: [
    `
      .confirm-actions {
        display: flex;
        justify-content: flex-end;
        gap: 0.75rem;
        margin-top: 1rem;
      }
    `,
  ],
})
export class ConfirmDeleteDialog {
  constructor(
    private dialogRef: MatDialogRef<ConfirmDeleteDialog>,
    @Inject(MAT_DIALOG_DATA) public data: ConfirmDeleteData
  ) {}

  close(result: boolean): void {
    this.dialogRef.close(result);
  }
}
