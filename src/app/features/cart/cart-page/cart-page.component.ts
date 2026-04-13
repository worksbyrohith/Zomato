import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CartService, CartItem } from '../../../services/cart.service';
import { OrderService } from '../../../services/order.service';
import { OrderCreateDto } from '../../../models/interfaces';

@Component({
  selector: 'app-cart-page',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  template: `
    <div class="container py-5 mt-4" style="min-height: 70vh;">
      <h2 class="fw-bolder mb-4">Secure Checkout</h2>

      <!-- EMPTY CART STATE -->
      <div *ngIf="(cartService.cartItems$ | async)?.length === 0" class="text-center py-5 my-5">
        <div class="mb-4 text-muted opacity-50">
          <i class="bi bi-cart-x-fill" style="font-size: 6rem;"></i>
        </div>
        <h3 class="fw-bold mb-3">Your cart is empty</h3>
        <p class="text-muted mb-4 fs-5">Looks like you haven't added anything to your cart yet.</p>
        <a routerLink="/restaurants" class="btn btn-warning btn-lg rounded-pill px-5 fw-bold shadow-sm">Explore Restaurants</a>
      </div>

      <!-- ACTIVE CART STATE -->
      <div *ngIf="(cartService.cartItems$ | async)?.length" class="row g-5">
        
        <!-- Left Column: Items -->
        <div class="col-lg-7">
          <div class="card border-0 shadow-sm rounded-4 mb-4">
            <div class="card-header bg-white border-bottom-0 pt-4 px-4 pb-0">
              <h5 class="fw-bold mb-0">Order Summary</h5>
            </div>
            <div class="card-body p-4">
              
              <!-- Cart Items Loop -->
              <div *ngFor="let item of cartService.cartItems$ | async; let last = last" 
                   class="d-flex align-items-center justify-content-between py-3"
                   [class.border-bottom]="!last">
                
                <div class="d-flex align-items-center gap-3 w-50">
                  <div class="bg-light rounded-3 d-flex align-items-center justify-content-center border" style="width: 64px; height: 64px; flex-shrink: 0;">
                    <i class="bi" 
                       [class.bi-egg-fried]="!item.menuItem.isVegetarian"
                       [class.text-danger]="!item.menuItem.isVegetarian"
                       [class.bi-circle-fill]="item.menuItem.isVegetarian" 
                       [class.text-success]="item.menuItem.isVegetarian"
                       class="fs-3"></i>
                  </div>
                  <div>
                    <h6 class="fw-bold mb-1 line-clamp-1">{{item.menuItem.name}}</h6>
                    <p class="text-muted small mb-0"><i class="bi bi-currency-rupee"></i>{{item.menuItem.price}}</p>
                  </div>
                </div>

                <div class="d-flex align-items-center justify-content-between w-50 ps-4">
                  <!-- Quality Controls -->
                  <div class="bg-light rounded-pill d-flex align-items-center border px-2 py-1 shadow-sm">
                    <button class="btn btn-sm btn-link text-dark px-2 py-0 border-0" (click)="decreaseQuantity(item)">
                      <i class="bi bi-dash-lg fw-bold"></i>
                    </button>
                    <span class="fw-bold px-2" style="min-width: 28px; text-align: center;">{{item.quantity}}</span>
                    <button class="btn btn-sm btn-link text-success px-2 py-0 border-0" (click)="increaseQuantity(item)">
                      <i class="bi bi-plus-lg fw-bold"></i>
                    </button>
                  </div>
                  <!-- Subtotal -->
                  <div class="fw-bold fs-6 tracking-tight text-end" style="min-width: 70px;">
                    <i class="bi bi-currency-rupee"></i>{{item.menuItem.price * item.quantity}}
                  </div>
                </div>

              </div>

            </div>
          </div>

          <!-- Delivery Details Form -->
          <div class="card border-0 shadow-sm rounded-4">
            <div class="card-body p-4">
              <h5 class="fw-bold mb-3 d-flex align-items-center"><i class="bi bi-geo-alt-fill text-warning me-2"></i> Delivery Location</h5>
              <div class="alert alert-danger rounded-3 fw-medium d-flex align-items-center mb-3 p-3 shadow-none border-0" *ngIf="errorMessage">
                <i class="bi bi-exclamation-octagon-fill me-2 fs-5"></i> {{ errorMessage }}
              </div>
              <div class="form-floating shadow-sm rounded-3 overflow-hidden">
                <textarea class="form-control border-0 pt-4 px-3" id="deliveryAddress" 
                          [(ngModel)]="deliveryAddress" 
                          placeholder="Enter your full address" 
                          style="height: 100px; resize: none; background-color: #f8f9fa;"></textarea>
                <label for="deliveryAddress" class="text-muted fw-medium"><i class="bi bi-building me-1"></i> Full Address & Landmark</label>
              </div>
            </div>
          </div>
        </div>

        <!-- Right Column: Bill Details -->
        <div class="col-lg-5">
          <div class="card border-0 shadow-sm rounded-4 sticky-top z-1" style="top: 100px;">
            <div class="card-body p-4">
              <h5 class="fw-bold mb-4">Bill Details</h5>
              
              <ng-container *ngIf="cartService.cartTotal$ | async as total">
                <div class="d-flex justify-content-between mb-3 text-muted">
                  <span>Item Total</span>
                  <span class="fw-medium text-dark"><i class="bi bi-currency-rupee"></i>{{total}}</span>
                </div>
                <div class="d-flex justify-content-between mb-3 text-muted">
                  <span>Delivery Partner Fee <i class="bi bi-info-circle ms-1 cursor-pointer"></i></span>
                  <span class="fw-medium text-dark"><i class="bi bi-currency-rupee"></i>49</span>
                </div>
                <div class="d-flex justify-content-between mb-3 text-muted">
                  <span>Taxes and Charges</span>
                  <span class="fw-medium text-dark"><i class="bi bi-currency-rupee"></i>{{ (total * 0.05) | number:'1.0-0' }}</span>
                </div>
                
                <hr class="my-4 opacity-10">

                <div class="d-flex justify-content-between mb-4">
                  <span class="fw-bold fs-5">To Pay</span>
                  <span class="fw-bold fs-4 text-success"><i class="bi bi-currency-rupee"></i>{{ total + 49 + (total * 0.05) | number:'1.0-0' }}</span>
                </div>

                <div class="bg-success bg-opacity-10 text-success rounded-3 p-3 mb-4 d-flex align-items-center gap-2 fw-semibold">
                  <i class="bi bi-patch-check-fill fs-5"></i> <span>Saving <i class="bi bi-currency-rupee"></i>120 with Zomato Select</span>
                </div>

                <button class="btn btn-dark w-100 btn-lg rounded-pill fw-bold py-3 shadow hover-lift" 
                        [disabled]="isProcessing || !deliveryAddress" 
                        (click)="placeOrder()">
                  <ng-container *ngIf="!isProcessing">
                    <i class="bi bi-lock-fill me-1"></i> Place Order
                  </ng-container>
                  <ng-container *ngIf="isProcessing">
                    <span class="spinner-border spinner-border-sm me-2"></span> Processing...
                  </ng-container>
                </button>
              </ng-container>

            </div>
          </div>
        </div>

      </div>
    </div>
  `,
  styles: [`
    :host { display: block; background: #f8f9fa; }
    .line-clamp-1 { display: -webkit-box; -webkit-line-clamp: 1; -webkit-box-orient: vertical; overflow: hidden; }
    .tracking-tight { letter-spacing: -0.5px; }
    .hover-lift { transition: transform 0.2s ease, box-shadow 0.2s ease; }
    .hover-lift:hover:not(:disabled) { transform: translateY(-3px); box-shadow: 0 10px 20px rgba(0,0,0,0.15) !important; background-color: #212529 !important; }
    .btn-link:hover { background: rgba(0,0,0,0.05); }
    .cursor-pointer { cursor: pointer; }
    .form-control:focus { box-shadow: none; border-color: #dee2e6; background-color: #fff !important; }
  `]
})
export class CartPageComponent {
  cartService = inject(CartService);
  private orderService = inject(OrderService);
  private router = inject(Router);

  deliveryAddress: string = '';
  isProcessing: boolean = false;
  errorMessage: string = '';

  increaseQuantity(item: CartItem) {
    this.cartService.addToCart(item.menuItem);
  }

  decreaseQuantity(item: CartItem) {
    this.cartService.removeFromCart(item.menuItem.itemId);
  }

  placeOrder() {
    if (!this.deliveryAddress.trim()) {
      this.errorMessage = 'Please provide a delivery address.';
      return;
    }

    const restaurantId = this.cartService.getRestaurantId();
    if (!restaurantId) return;

    let itemsInfo: CartItem[] = [];
    this.cartService.cartItems$.subscribe(items => itemsInfo = items).unsubscribe();

    if (!itemsInfo || itemsInfo.length === 0) return;

    const orderDto: OrderCreateDto = {
      restaurantId: restaurantId,
      deliveryAddress: this.deliveryAddress,
      items: itemsInfo.map(i => ({ itemId: i.menuItem.itemId, quantity: i.quantity }))
    };

    this.isProcessing = true;
    this.errorMessage = '';

    this.orderService.placeOrder(orderDto).subscribe({
      next: (order) => {
        this.cartService.clearCart();
        this.router.navigate(['/orders/confirmation', order.orderId]);
      },
      error: (err) => {
        console.error(err);
        this.isProcessing = false;
        this.errorMessage = 'Failed to place order. Please try again.';
      }
    });
  }
}