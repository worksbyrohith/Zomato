import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="container-fluid g-0 bg-light" style="min-height: 100vh;">
      <div class="row g-0 h-100">
        
        <!-- Sidebar -->
        <div class="col-auto bg-dark text-white d-flex flex-column shadow pb-4 sticky-top" style="width: 280px; height: 100vh;">
          <div class="p-4 border-bottom border-secondary border-opacity-25 mb-3">
            <h4 class="fw-bolder mb-0 d-flex align-items-center tracking-tight">
              <div class="bg-warning text-dark rounded px-2 py-1 me-2"><i class="bi bi-fire fs-5"></i></div>
              AdminPanel
            </h4>
          </div>
          
          <ul class="nav nav-pills flex-column mb-auto px-3 gap-2">
            <li class="nav-item">
              <a href="#" class="nav-link active bg-warning text-dark fw-bold rounded-3 px-3 py-2 d-flex align-items-center gap-3">
                <i class="bi bi-grid-1x2-fill fs-5"></i> Dashboard
              </a>
            </li>
            <li class="nav-item">
              <a href="#" class="nav-link text-white-50 hover-white fw-medium rounded-3 px-3 py-2 d-flex align-items-center gap-3">
                <i class="bi bi-receipt fs-5"></i> Orders <span class="badge bg-danger ms-auto rounded-pill">12</span>
              </a>
            </li>
            <li class="nav-item">
              <a href="#" class="nav-link text-white-50 hover-white fw-medium rounded-3 px-3 py-2 d-flex align-items-center gap-3">
                <i class="bi bi-card-list fs-5"></i> Menus
              </a>
            </li>
            <li class="nav-item">
              <a href="#" class="nav-link text-white-50 hover-white fw-medium rounded-3 px-3 py-2 d-flex align-items-center gap-3">
                <i class="bi bi-shield-check fs-5"></i> Review Ops <i class="bi bi-exclamation-circle-fill text-warning ms-auto"></i>
              </a>
            </li>
          </ul>

          <div class="px-4 mt-auto">
            <div class="bg-white bg-opacity-10 rounded-4 p-3 d-flex align-items-center gap-3">
              <img src="https://ui-avatars.com/api/?name=Admin&background=fff&color=000&bold=true" class="rounded-circle" width="40">
              <div>
                <h6 class="fw-bold mb-0 text-white fs-6">Head Chef</h6>
                <small class="text-white-50">Admin</small>
              </div>
            </div>
          </div>
        </div>

        <!-- Main Content -->
        <div class="col d-flex flex-column h-100 overflow-auto">
          
          <!-- Top Header -->
          <header class="bg-white shadow-sm px-4 py-3 d-flex justify-content-between align-items-center sticky-top z-1">
            <div>
              <h4 class="fw-bold mb-0">Overview</h4>
              <p class="text-muted small mb-0">Welcome back, here's what's happening today.</p>
            </div>
            <div class="d-flex gap-3 align-items-center">
              <button class="btn btn-light rounded-circle shadow-sm position-relative" style="width: 45px; height: 45px;">
                <i class="bi bi-bell fs-5"></i>
                <span class="position-absolute top-0 start-100 translate-middle p-2 bg-danger border border-light rounded-circle border-2"></span>
              </button>
            </div>
          </header>

          <main class="p-4 p-md-5">
            <!-- Summary Cards -->
            <div class="row g-4 mb-5">
              
              <div class="col-md-6 col-xl-3">
                <div class="card border-0 shadow-sm rounded-4 h-100 stat-card">
                  <div class="card-body p-4">
                    <div class="d-flex justify-content-between align-items-center mb-3">
                      <div class="bg-success bg-opacity-10 text-success rounded-3 p-3 d-flex align-items-center justify-content-center">
                        <i class="bi bi-currency-rupee fs-4"></i>
                      </div>
                      <span class="badge bg-success bg-opacity-10 text-success fw-bold rounded-pill">+14.5%</span>
                    </div>
                    <h3 class="fw-bolder mb-1">1,24,500</h3>
                    <p class="text-muted fw-medium mb-0">Total Revenue (Today)</p>
                  </div>
                </div>
              </div>

              <div class="col-md-6 col-xl-3">
                <div class="card border-0 shadow-sm rounded-4 h-100 stat-card">
                  <div class="card-body p-4">
                    <div class="d-flex justify-content-between align-items-center mb-3">
                      <div class="bg-warning bg-opacity-10 text-warning-emphasis rounded-3 p-3 d-flex align-items-center justify-content-center">
                         <i class="bi bi-inboxes fs-4"></i>
                      </div>
                    </div>
                    <h3 class="fw-bolder mb-1">142</h3>
                    <p class="text-muted fw-medium mb-0">Active Orders</p>
                  </div>
                </div>
              </div>

              <div class="col-md-6 col-xl-3">
                <div class="card border-0 shadow-sm rounded-4 h-100 stat-card">
                  <div class="card-body p-4">
                    <div class="d-flex justify-content-between align-items-center mb-3">
                      <div class="bg-danger bg-opacity-10 text-danger rounded-3 p-3 d-flex align-items-center justify-content-center">
                         <i class="bi bi-robot fs-4"></i>
                      </div>
                      <span class="badge bg-danger rounded-pill shadow-sm">AI Flagged</span>
                    </div>
                    <h3 class="fw-bolder mb-1">8</h3>
                    <p class="text-muted fw-medium mb-0">Suspicious Reviews</p>
                  </div>
                </div>
              </div>

              <div class="col-md-6 col-xl-3">
                <div class="card border-0 shadow-sm rounded-4 h-100 stat-card">
                  <div class="card-body p-4">
                    <div class="d-flex justify-content-between align-items-center mb-3">
                      <div class="bg-info bg-opacity-10 text-info-emphasis rounded-3 p-3 d-flex align-items-center justify-content-center">
                         <i class="bi bi-calendar-check fs-4"></i>
                      </div>
                      <span class="badge bg-dark rounded-pill">Tonight</span>
                    </div>
                    <h3 class="fw-bolder mb-1">24</h3>
                    <p class="text-muted fw-medium mb-0">Table Reservations</p>
                  </div>
                </div>
              </div>

            </div>

            <!-- Main Table Section -->
            <div class="card border-0 shadow-sm rounded-4 overflow-hidden mb-4">
              <div class="card-header bg-white border-bottom pt-4 pb-3 px-4 d-flex justify-content-between align-items-center">
                <h5 class="fw-bold mb-0">Live Order Pipeline</h5>
                <button class="btn btn-outline-dark btn-sm rounded-pill fw-medium px-3"><i class="bi bi-funnel me-1"></i> Filter</button>
              </div>
              <div class="table-responsive">
                <table class="table table-hover align-middle mb-0">
                  <thead class="table-light text-muted small text-uppercase">
                    <tr>
                      <th class="px-4 py-3">Order ID</th>
                      <th class="py-3">Customer</th>
                      <th class="py-3">Amount</th>
                      <th class="py-3">Pipeline Status</th>
                      <th class="py-3">Time</th>
                      <th class="px-4 py-3 text-end">Action</th>
                    </tr>
                  </thead>
                  <tbody class="border-top-0">
                    
                    <tr>
                      <td class="px-4 fw-bold">#ORD-9021</td>
                      <td>
                        <div class="fw-bold text-dark">Ravi Kumar</div>
                        <small class="text-muted">4 items • Delivery</small>
                      </td>
                      <td class="fw-bold fs-6"><i class="bi bi-currency-rupee"></i> 890</td>
                      <td><span class="badge bg-warning text-dark border border-warning px-3 py-2 rounded-pill shadow-sm"><i class="bi bi-fire me-1"></i> Cooking</span></td>
                      <td class="text-muted small">8 mins ago</td>
                      <td class="px-4 text-end">
                        <button class="btn btn-dark btn-sm rounded-pill px-3 fw-medium">Ready</button>
                      </td>
                    </tr>

                    <tr>
                      <td class="px-4 fw-bold">#ORD-9022</td>
                      <td>
                        <div class="fw-bold text-dark">Priya Sharma</div>
                        <small class="text-muted">1 item • Takeaway</small>
                      </td>
                      <td class="fw-bold fs-6"><i class="bi bi-currency-rupee"></i> 240</td>
                      <td><span class="badge bg-success bg-opacity-10 text-success border border-success fw-bold px-3 py-2 rounded-pill shadow-sm"><i class="bi bi-check-circle me-1"></i> Ready</span></td>
                      <td class="text-muted small">15 mins ago</td>
                      <td class="px-4 text-end">
                        <button class="btn btn-outline-success btn-sm rounded-pill px-3 fw-medium">Handover</button>
                      </td>
                    </tr>

                    <tr>
                      <td class="px-4 fw-bold">#ORD-9023</td>
                      <td>
                        <div class="fw-bold text-dark">Alex M.</div>
                        <small class="text-muted">6 items • Delivery</small>
                      </td>
                      <td class="fw-bold fs-6"><i class="bi bi-currency-rupee"></i> 2,100</td>
                      <td><span class="badge bg-danger bg-opacity-10 text-danger border border-danger fw-bold px-3 py-2 rounded-pill shadow-sm animate-pulse"><i class="bi bi-bell me-1"></i> New Order</span></td>
                      <td class="text-muted small">Just now</td>
                      <td class="px-4 text-end">
                        <button class="btn btn-dark btn-sm rounded-pill px-3 fw-medium">Accept</button>
                      </td>
                    </tr>

                  </tbody>
                </table>
              </div>
            </div>

          </main>
        </div>

      </div>
    </div>
  `,
  styles: [`
    :host { display: block; overflow: hidden; height: 100vh; }
    .tracking-tight { letter-spacing: -0.5px; }
    .hover-white { transition: all 0.2s ease; }
    .hover-white:hover { color: #fff !important; background-color: rgba(255,255,255,0.05); }
    .stat-card { transition: transform 0.2s ease, box-shadow 0.2s ease; }
    .stat-card:hover { transform: translateY(-5px); box-shadow: 0 10px 25px rgba(0,0,0,0.08) !important; }
    
    .animate-pulse { animation: pulse 2s infinite cubic-bezier(0.4, 0, 0.6, 1); }
    @keyframes pulse {
      0%, 100% { opacity: 1; }
      50% { opacity: .5; }
    }
  `]
})
export class DashboardComponent {

}