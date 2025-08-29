import { Component } from '@angular/core';


@Component({
  selector: 'app-header',
  standalone: false,
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css'],
  template: `
    <div class="header">
      <span>UCO Bank Reporting</span>
      <span style="color:MediumBlue; background-color:gold;  font-weight:bold">  Welcome to UCO Bank (ADF Reports)  </span>
      <button mat-button (click)="logout()">Logout</button>
    </div>
  `,
  styles: [`.header { display: flex; justify-content: space-between; padding: 2px; background: #f5f5f5; }`]
})
export class HeaderComponent {
  logout() {
    sessionStorage.clear();
    35
    location.href = '/login';
  }
}
