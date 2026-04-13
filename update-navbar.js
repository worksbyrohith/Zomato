const fs = require('fs');

const code = import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../core/auth/services/auth.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: \
    <nav class="navbar navbar-expand-lg navbar-dark bg-dark py-3 w-100 shadow-sm border-bottom border-secondary border-opacity-25" id="mainNav">
      <div class="container-lg">
        <a class="navbar-brand fw-bolder fs-4 text-white d-flex align-items-center tracking-tight" routerLink="/">
          <div class="bg-warning rounded p-2 me-2 shadow-sm d-flex align-items-center justify-content-center" style="width: 38px; height: 38px;">
            <i class="bi bi-fire text-dark fs-5"></i> 
          </div>
          <span>Burnt<span class="text-warning">Brotta</span></span>
        </a>
        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarContent">
          <i class="bi bi-list text-white fs-2"></i>
        </button>
        <div class="collapse navbar-collapse mt-3 mt-lg-0" id="navbarContent">
          <ul class="navbar-nav ms-auto mb-2 mb-lg-0 align-items-lg-center gap-3">
             <ng-container *ngIf="!(auth.currentUser$ | async)">
              <li class="nav-item"><a class="nav-link text-light" routerLink="/restaurants">Restaurants</a></li>
              <li class="nav-item"><a class="nav-link text-light" routerLink="/offers">Offers</a></li>
              <li class="nav-item"><a class="btn btn-outline-light rounded-pill px-4" routerLink="/login">Log In</a></li>
              <li class="nav-item"><a class="btn btn-warning rounded-pill px-4 text-dark" routerLink="/register">Sign Up</a></li>
            </ng-container>
            <ng-container *ngIf="auth.currentUser$ | async as user">
              <li class="nav-item"><a class="nav-link text-light" routerLink="/restaurants">Browse</a></li>
              <li class="nav-item"><a class="nav-link text-light" routerLink="/cart"><i class="bi bi-cart3 fs-5"></i> Cart</a></li>
              <li class="nav-item"><a class="nav-link text-light" routerLink="/profile">Profile</a></li>
              <li class="nav-item"><button class="btn btn-sm btn-danger rounded-pill px-3 ms-2" (click)="logout()">Sign Out</button></li>
            </ng-container>
          </ul>
        </div>
      </div>
    </nav>
  \,
  styles: [\
    .tracking-tight { letter-spacing: -0.5px; }
  \]
})
export class NavbarComponent {
  auth = inject(AuthService);
  logout() { this.auth.logout(); }
}
;

fs.writeFileSync('src/app/shared/navbar/navbar.component.ts', code);
