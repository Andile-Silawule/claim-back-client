
import {
  Component,
  inject,
  OnInit,
  ChangeDetectorRef
} from '@angular/core';

import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';

import { NotificationService } from '../../services/notification.service';
import { Notification } from '../../services/notification';

@Component({
  selector: 'app-notifications',
  imports: [DatePipe, RouterLink],
  templateUrl: './notifications.html',
  styleUrl: './notifications.css'
})
export class Notifications implements OnInit {

  private notificationService = inject(NotificationService);
  private cdr = inject(ChangeDetectorRef);

  notifications: Notification[] = [];

  isLoading = false;
  errorMessage = '';

  ngOnInit(): void {
    this.loadNotifications();
  }

  loadNotifications(): void {
    this.isLoading = true;
    this.errorMessage = '';

    this.notificationService.getNotifications().subscribe({
      next: (response: Notification[]) => {
        this.notifications = response;
        this.isLoading = false;
        this.cdr.markForCheck();
      },

      error: (error: HttpErrorResponse) => {
        console.error('Notifications error:', error);
        this.errorMessage = 'Could not load notifications.';
        this.isLoading = false;
        this.cdr.markForCheck();
      }
    });
  }

  markAsRead(notification: Notification): void {
    if (notification.isRead) {
      return;
    }

    this.notificationService.markAsRead(notification.id).subscribe({
      next: () => {
        notification.isRead = true;
        this.cdr.markForCheck();
      },

      error: (error: HttpErrorResponse) => {
        console.error('Mark notification as read error:', error);
        this.errorMessage = 'Could not update notification.';
        this.cdr.markForCheck();
      }
    });
  }

  markAllAsRead(): void {
    const unread = this.notifications.filter(n => !n.isRead);

    unread.forEach(notification => {
      this.markAsRead(notification);
    });
  }

  get unreadCount(): number {
    return this.notifications.filter(n => !n.isRead).length;
  }
}
