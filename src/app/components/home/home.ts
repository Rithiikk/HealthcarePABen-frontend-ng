import { Component, OnInit, signal } from '@angular/core';
import { QuickLinksComponent } from '../quickLink/quick-links';
@Component({
  selector: 'app-home',
  standalone: true,
  imports: [QuickLinksComponent],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home implements OnInit {

  // User session details
  readonly username = signal<string>('—');
  readonly assignedRole = signal<string>('—');
  readonly lastLogin = signal<string>('—');

  // Active navigation
  readonly activeNav = signal<string>('Home');

  readonly navigationItems = [
    {
      label: 'Home',
      icon: 'bi-house-door-fill',
      dropdown: false
    },
    {
      label: 'Queue Manager',
      icon: 'bi-list-ul',
      dropdown: false
    },
    {
      label: 'Document Mgmt',
      icon: 'bi-file-earmark-text-fill',
      dropdown: false
    },
    {
      label: 'IRE Mgmt',
      icon: 'bi-clipboard2-fill',
      dropdown: false
    },
    {
      label: 'Reports',
      icon: 'bi-file-earmark-bar-graph-fill',
      dropdown: false
    },
    {
      label: 'Setup',
      icon: 'bi-gear-fill',
      dropdown: false
    },
    {
      label: 'My Recent EOCs',
      icon: 'bi-list-task',
      dropdown: true
    },
    {
      label: 'Support',
      icon: 'bi-display',
      dropdown: true
    },
    {
      label: 'My Profile',
      icon: 'bi-person-circle',
      dropdown: true
    }
  ];

  ngOnInit(): void {
    this.loadUserSession();
  }

  // Retrieve user details from localStorage
  private loadUserSession(): void {

    if (typeof window === 'undefined') {
      return;
    }

    try {
      const storedUsername =
        localStorage.getItem('username');

      const storedRole =
        localStorage.getItem('role');

      const storedLastLogin =
        localStorage.getItem('lastLoginAt');

      this.username.set(storedUsername?.trim() || '—');

      this.assignedRole.set(storedRole?.trim() || '—');

      this.lastLogin.set(
        storedLastLogin
          ? this.formatEasternTime(storedLastLogin)
          : '—'
      );

      // Temporary debugging
      console.log('Session fields available:', {
        username: !!storedUsername,
        role: !!storedRole,
        lastLoginAt: !!storedLastLogin
      });

    } catch (error) {
      console.error('Unable to load user session:', error);
    }
  }

  // Convert UTC timestamp to US Eastern Time
  private formatEasternTime(value: string): string {

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) {
      return '—';
    }

    return new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/New_York',
      month: '2-digit',
      day: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hourCycle: 'h23'
    }).format(date).replace(',', '');
  }

  // Update selected navigation
  selectNavigation(label: string): void {
    this.activeNav.set(label);
  }

}