import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-restaurant-detail',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <!-- Top Hero Section with Cover Image -->
    <div class="restaurant-hero position-relative">
      <div class="overlay position-absolute top-0 start-0 w-100 h-100 bg-dark bg-opacity-50"></div>
      <div class="container h-100 d-flex align-items-end pb-4 position-relative z-1">
        <div class="text-white w-100 d-flex flex-column flex-md-row justify-content-between align-items-md-end gap-3 gap-md-0">
          <div>
            <span class="badge bg-warning text-dark mb-2 px-3 py-2 fw-bold shadow-sm rounded-pill"><i class="bi bi-star-fill me-1"></i> 4.8 Exceptional</span>
            <h1 class="display-4 fw-bolder mb-1" style="letter-spacing: -1px;">The Gourmet Kitchen</h1>
            <p class="fs-5 opacity-75 mb-0"><i class="bi bi-geo-alt-fill me-1"></i> Culinary District, Downtown • Italian, Continental</p>
          </div>
          <div class="d-flex gap-2">
            <div class="bg-white bg-opacity-25 backdrop-blur px-4 py-2 rounded-4 text-center">
              <p class="mb-0 text-uppercase fw-bold text-white-50" style="font-size: 0.75rem;">Delivery</p>
              <h5 class="mb-0 fw-bold">30-45 Min</h5>
            </div>
            <div class="bg-white bg-opacity-25 backdrop-blur px-4 py-2 rounded-4 text-center">
              <p class="mb-0 text-uppercase fw-bold text-white-50" style="font-size: 0.75rem;">Cost for Two</p>
              <h5 class="mb-0 fw-bold"><i class="bi bi-currency-rupee"></i>1,200</h5>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Sticky Navigation Tabs -->
    <div class="bg-white shadow-sm sticky-top z-2 border-bottom">
      <div class="container">
        <ul class="nav nav-underline fw-semibold custom-tabs fs-5" style="column-gap: 2rem;">
          <li class="nav-item">
            <a class="nav-link py-3 cursor-pointer" [class.active]="activeTab() === 'order'" (click)="activeTab.set('order')">Order Online</a>
          </li>
          <li class="nav-item">
            <a class="nav-link py-3 cursor-pointer" [class.active]="activeTab() === 'book'" (click)="activeTab.set('book')">Book a Table</a>
          </li>
          <li class="nav-item">
            <a class="nav-link py-3 cursor-pointer" [class.active]="activeTab() === 'reviews'" (click)="activeTab.set('reviews')">Reviews <span class="badge bg-light text-dark ms-1 rounded-pill">128</span></a>
          </li>
        </ul>
      </div>
    </div>

    <!-- Main Content Area -->
    <div class="container py-5 bg-light" style="min-height: 50vh;">
      
      <!-- ORDER TAB -->
      <div class="row g-4 animate-fade-in" *ngIf="activeTab() === 'order'">
        <div class="col-lg-8">
          <div class="d-flex justify-content-between align-items-center mb-4">
            <h3 class="fw-bold mb-0">Recommended</h3>
            <div class="form-check form-switch fs-5">
              <input class="form-check-input" type="checkbox" id="vegOnlySwitch">
              <label class="form-check-label text-success fw-bold" for="vegOnlySwitch">Veg Only</label>
            </div>
          </div>
          
          <!-- Menu Items List -->
          <div class="d-flex flex-column gap-3">
            <div class="card border-0 shadow-sm rounded-4 overflow-hidden menu-card" *ngFor="let item of [1,2,3,4]">
              <div class="row g-0">
                <div class="col-8 p-4">
                  <div class="d-flex align-items-center gap-2 mb-1">
                    <i class="bi bi-caret-up-square-fill text-success fs-5"></i>
                    <span class="badge bg-warning bg-opacity-25 text-warning-emphasis px-2 py-1 rounded-1 fw-bold fs-7"><i class="bi bi-star-fill me-1"></i> Bestseller</span>
                  </div>
                  <h4 class="fw-bold mb-1">Truffle Mushroom Risotto</h4>
                  <p class="fw-semibold fs-5 mb-2"><i class="bi bi-currency-rupee"></i> 499</p>
                  <p class="text-muted small mb-0 pe-md-4 line-clamp-2">Creamy Arborio rice slow-cooked with earthy black truffles, white wine, and aged parmesan cheese, finished with a drizzle of truffle oil.</p>
                </div>
                <div class="col-4 d-flex align-items-center justify-content-center p-3 position-relative">
                  <div class="position-relative w-100 h-100 rounded-3 overflow-hidden shadow-sm aspect-ratio-square menu-img-wrapper" style="max-height: 140px;">
                    <img src="https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&q=80&w=400" class="w-100 h-100 object-fit-cover transition" alt="Dish image">
                    <button class="position-absolute bottom-0 start-50 translate-middle-x mb-2 shadow-sm fw-bold border-0 text-success bg-white px-4 py-2 rounded-3 fs-6 add-btn text-uppercase transition">
                      ADD
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Floating Cart Summary -->
        <div class="col-lg-4 d-none d-lg-block">
          <div class="card border-0 shadow-sm rounded-4 sticky-cart" style="top: 100px;">
            <div class="card-header bg-transparent border-0 pt-4 px-4 pb-2">
              <h4 class="fw-bold mb-0">Your Cart</h4>
              <p class="text-muted small">from The Gourmet Kitchen</p>
            </div>
            <div class="card-body px-4">
              <div class="text-center py-5">
                <div class="mb-3 opacity-25">
                  <i class="bi bi-cart-x" style="font-size: 4rem;"></i>
                </div>
                <p class="text-muted fw-medium fs-5">Good food is always cooking!</p>
                <p class="text-muted small">Go ahead, order some yummy items from the menu.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- BOOK A TABLE TAB -->
      <div class="row animate-fade-in" *ngIf="activeTab() === 'book'">
        <div class="col-lg-8 mx-auto">
          <div class="card border-0 shadow-sm rounded-4 p-4 p-md-5">
            <h3 class="fw-bold mb-4 text-center">Reserve Your Table</h3>
            
            <div class="row g-4 mb-4">
              <div class="col-md-6">
                <label class="form-label fw-semibold text-muted">Select Date</label>
                <div class="input-group input-group-lg">
                  <span class="input-group-text bg-light border-0"><i class="bi bi-calendar3"></i></span>
                  <input type="date" class="form-control bg-light border-0 fw-medium text-dark">
                </div>
              </div>
              <div class="col-md-6">
                <label class="form-label fw-semibold text-muted">Party Size</label>
                <div class="input-group input-group-lg">
                  <span class="input-group-text bg-light border-0"><i class="bi bi-people-fill"></i></span>
                  <select class="form-select bg-light border-0 fw-medium text-dark">
                    <option>2 Guests</option>
                    <option>3 Guests</option>
                    <option>4 Guests</option>
                    <option>5+ Guests</option>
                  </select>
                </div>
              </div>
            </div>

            <label class="form-label fw-semibold text-muted mb-3">Available Slots</label>
            <div class="d-flex flex-wrap gap-2 mb-5">
              <button class="btn btn-outline-dark rounded-pill px-4 active fw-medium">19:00 PM</button>
              <button class="btn btn-outline-dark rounded-pill px-4 fw-medium">19:30 PM</button>
              <button class="btn btn-outline-dark rounded-pill px-4 fw-medium">20:00 PM</button>
              <button class="btn btn-outline-dark rounded-pill px-4 fw-medium" disabled>20:30 PM (Full)</button>
              <button class="btn btn-outline-dark rounded-pill px-4 fw-medium">21:00 PM</button>
            </div>

            <button class="btn btn-dark w-100 btn-lg rounded-pill fw-bold py-3">Confirm Reservation</button>
          </div>
        </div>
      </div>

      <!-- REVIEWS TAB -->
      <div class="row animate-fade-in" *ngIf="activeTab() === 'reviews'">
        <div class="col-lg-8 mx-auto">
          
          <div class="card border-0 shadow-sm rounded-4 mb-5 bg-dark text-white p-4">
             <div class="row align-items-center text-center text-md-start">
               <div class="col-md-4 border-end border-secondary">
                 <h1 class="display-2 fw-bold text-warning mb-0">4.8</h1>
                 <div class="text-warning fs-5">
                   <i class="bi bi-star-fill"></i><i class="bi bi-star-fill"></i><i class="bi bi-star-fill"></i><i class="bi bi-star-fill"></i><i class="bi bi-star-half"></i>
                 </div>
                 <p class="text-light opacity-50 small mt-1 mb-0">Based on 1,450 verified reviews</p>
               </div>
               <div class="col-md-8 ps-md-5 mt-4 mt-md-0">
                 <h4 class="fw-bold mb-2">Authenticity Guaranteed</h4>
                 <p class="text-light opacity-75 mb-0">Zomato employs advanced machine learning to scrub fake reviews. All scores above 90% indicate highly verified, genuine customer experiences from completed orders.</p>
               </div>
             </div>
          </div>

          <h4 class="fw-bold mb-4">Customer Experiences</h4>
          
          <div class="d-flex flex-column gap-4">
            <!-- Review Mock 1 -->
            <div class="card border-0 shadow-sm rounded-4 p-4 bg-white">
              <div class="d-flex justify-content-between align-items-start mb-3">
                <div class="d-flex align-items-center gap-3">
                  <img src="https://ui-avatars.com/api/?name=Alex+M&background=random" class="rounded-circle" width="48">
                  <div>
                    <h6 class="fw-bold mb-0">Alex M.</h6>
                    <div class="d-flex align-items-center gap-2">
                       <span class="text-warning small"><i class="bi bi-star-fill"></i><i class="bi bi-star-fill"></i><i class="bi bi-star-fill"></i><i class="bi bi-star-fill"></i><i class="bi bi-star-fill"></i></span>
                       <span class="text-muted small">2 days ago</span>
                    </div>
                  </div>
                </div>
                <div class="badge bg-success bg-opacity-10 text-success border border-success fw-bold px-3 py-2 rounded-pill d-flex align-items-center gap-1 shadow-sm">
                   <i class="bi bi-shield-check"></i> 98% Authentic
                </div>
              </div>
              <p class="text-dark mb-0 fs-6">The Truffle Risotto was an absolute dream. The delivery was fast, perfectly packaged, and the food was steaming hot. Highly recommend their pasta section!</p>
            </div>

            <!-- Review Mock 2 -->
            <div class="card border-0 shadow-sm rounded-4 p-4 bg-white">
              <div class="d-flex justify-content-between align-items-start mb-3">
                <div class="d-flex align-items-center gap-3">
                  <img src="https://ui-avatars.com/api/?name=Sam+K&background=random" class="rounded-circle" width="48">
                  <div>
                    <h6 class="fw-bold mb-0">Samantha K.</h6>
                    <div class="d-flex align-items-center gap-2">
                       <span class="text-warning small"><i class="bi bi-star-fill"></i><i class="bi bi-star-fill"></i><i class="bi bi-star-fill"></i><i class="bi bi-star-fill"></i><i class="bi bi-star"></i></span>
                       <span class="text-muted small">1 week ago</span>
                    </div>
                  </div>
                </div>
                <div class="badge bg-success bg-opacity-10 text-success border border-success fw-bold px-3 py-2 rounded-pill d-flex align-items-center gap-1 shadow-sm">
                   <i class="bi bi-shield-check"></i> 92% Authentic
                </div>
              </div>
              <p class="text-dark mb-0 fs-6">Really good ambience when we dined in, and the delivery experience was almost just as good. The sourdough pizza is a must try.</p>
            </div>
          </div>
        </div>
      </div>
      
    </div>
  `,
  styles: [`
    :host { display: block; background: #f8f9fa; }
    .restaurant-hero { 
      height: 350px; 
      background: url('https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&q=80&w=2000') center/cover;
    }
    .custom-tabs .nav-link { color: #6c757d; border-bottom: 3px solid transparent; transition: all 0.2s ease; }
    .custom-tabs .nav-link.active { color: #000; border-color: #000; }
    .custom-tabs .nav-link:hover:not(.active) { color: #000; }
    .line-clamp-2 { display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
    .cursor-pointer { cursor: pointer; }
    .backdrop-blur { backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px); }
    .menu-card { transition: all 0.2s ease; border: 1px solid rgba(0,0,0,0.05) !important; }
    .menu-card:hover { transform: translateX(8px); box-shadow: 0 10px 25px rgba(0,0,0,0.08) !important; }
    .add-btn { bottom: -20px; transition: all 0.2s ease; }
    .menu-img-wrapper:hover .add-btn { transform: translate(-50%, -8px) !important; box-shadow: 0 4px 15px rgba(25,135,84,0.3) !important; }
    .menu-img-wrapper:hover img { transform: scale(1.05); }
    .transition { transition: all 0.3s ease; }
    .sticky-cart { position: sticky; }
    .fs-7 { font-size: 0.75rem; }
    .animate-fade-in { animation: fadeIn 0.4s ease-out; }
    @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
  `]
})
export class RestaurantDetailComponent {
  activeTab = signal<'order' | 'book' | 'reviews'>('order');
}