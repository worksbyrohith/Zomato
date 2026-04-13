import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-restaurant-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="hero-section">
      <div class="container text-center text-white py-5">
        <h1 class="display-3 fw-bold mb-4 animate-fade-in">Premium Eats, <span class="text-warning">Delivered Fast</span></h1>
        <p class="lead mb-5 opacity-75">Discover the best culinary experiences around you with real-time tracking.</p>
        
        <div class="search-container mx-auto" style="max-width: 600px;">
          <div class="input-group input-group-lg shadow-lg rounded-pill overflow-hidden bg-white p-2">
            <span class="input-group-text bg-transparent border-0"><i class="bi bi-search text-muted"></i></span>
            <input type="text" class="form-control border-0 shadow-none prompt-text" placeholder="Search for restaurants, cuisines, or dishes...">
            <button class="btn btn-warning rounded-pill px-4 fw-semibold text-dark">Find Food</button>
          </div>
        </div>
      </div>
    </div>

    <div class="container py-5 mt-4">
      <div class="d-flex justify-content-between align-items-end mb-4">
        <div>
          <h2 class="fw-bold mb-1">Featured Restaurants</h2>
          <p class="text-muted">Handpicked favorites based on authentic reviews.</p>
        </div>
        <div class="d-flex gap-2">
          <button class="btn btn-outline-dark rounded-pill px-3"><i class="bi bi-sliders me-1"></i> Filters</button>
          <button class="btn btn-outline-dark rounded-pill px-3 active">Near Me</button>
        </div>
      </div>

      <div class="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
        <!-- Mock Restaurant Card -->
        <div class="col" *ngFor="let i of [1, 2, 3, 4, 5, 6]">
          <div class="card h-100 border-0 shadow-sm restaurant-card rounded-4 overflow-hidden">
            <div class="position-relative">
              <img src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=800" class="card-img-top" alt="Restaurant Image" style="height: 200px; object-fit: cover;">
              <span class="badge bg-white text-dark position-absolute top-0 end-0 m-3 px-2 py-1 shadow-sm rounded-pill fw-semibold">
                <i class="bi bi-star-fill text-warning me-1"></i> 4.8
              </span>
              <span class="badge bg-danger position-absolute top-0 start-0 m-3 px-2 py-1 shadow-sm rounded-pill">
                20% OFF
              </span>
            </div>
            
            <div class="card-body p-4">
              <div class="d-flex justify-content-between align-items-center mb-2">
                <h5 class="card-title fw-bold mb-0">The Gourmet Kitchen</h5>
                <span class="text-success small fw-semibold"><i class="bi bi-circle-fill small me-1"></i>Open</span>
              </div>
              <p class="text-muted small mb-3">Italian • Continental • Desserts</p>
              
              <div class="d-flex gap-3 text-muted small mb-4">
                <span><i class="bi bi-clock me-1"></i> 30-40 min</span>
                <span><i class="bi bi-geo-alt me-1"></i> 2.5 km</span>
                <span><i class="bi bi-currency-rupee"></i> 600 for two</span>
              </div>

              <div class="d-grid">
                <a routerLink="/restaurants/1" class="btn btn-dark rounded-3 fw-medium transition-all">View Details</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .hero-section {
      background: linear-gradient(135deg, rgba(0,0,0,0.8), rgba(0,0,0,0.6)), url('https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=2070') center/cover;
      padding: 8rem 0 6rem;
      margin-top: -76px;
    }
    .restaurant-card {
      transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      cursor: pointer;
    }
    .restaurant-card:hover {
      transform: translateY(-8px);
      box-shadow: 0 15px 30px rgba(0,0,0,0.1) !important;
    }
    .transition-all { transition: all 0.2s ease; }
    .restaurant-card:hover .btn-dark { background-color: #ffc107; color: #000; border-color: #ffc107; }
    .animate-fade-in { animation: fadeIn 1s ease-out; }
    @keyframes fadeIn { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
  `]
})
export class RestaurantListComponent {}