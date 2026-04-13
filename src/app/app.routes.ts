import { Routes } from '@angular/router';
import { LoginComponent } from './core/auth/login/login.component';
import { RegisterComponent } from './core/auth/register/register.component';
import { RestaurantListComponent } from './features/restaurant/restaurant-list/restaurant-list.component';
import { RestaurantDetailComponent } from './features/restaurant/restaurant-detail/restaurant-detail.component';
import { CartSidebarComponent } from './features/cart/cart-sidebar/cart-sidebar.component';
import { OrderConfirmationComponent } from './features/order/order-confirmation/order-confirmation.component';
import { OrderHistoryComponent } from './features/order/order-history/order-history.component';
import { OrderDetailComponent } from './features/order/order-detail/order-detail.component';
import { MyBookingsComponent } from './features/reservation/my-bookings/my-bookings.component';
import { BookingFormComponent } from './features/reservation/booking-form/booking-form.component';
import { PointsBalanceComponent } from './features/loyalty/points-balance/points-balance.component';
import { DashboardComponent } from './admin/dashboard/dashboard.component';
import { ManageRestaurantsComponent } from './admin/manage-restaurants/manage-restaurants.component';
import { ManageMenusComponent } from './admin/manage-menus/manage-menus.component';
import { ManageReviewsComponent } from './admin/manage-reviews/manage-reviews.component';
import { ManageOrdersComponent } from './admin/manage-orders/manage-orders.component';
import { ManageInventoryComponent } from './admin/manage-inventory/manage-inventory.component';
import { ManageReservationsComponent } from './admin/manage-reservations/manage-reservations.component';
import { ManageCouponsComponent } from './admin/manage-coupons/manage-coupons.component';
import { ManageUsersComponent } from './admin/manage-users/manage-users.component';
import { authGuard } from './guards/auth.guard';
import { adminGuard } from './guards/admin.guard';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: '', component: RestaurantListComponent },
  { path: 'restaurants', component: RestaurantListComponent },
  { path: 'restaurants/:id', component: RestaurantDetailComponent },
  { path: 'cart', component: CartSidebarComponent, canActivate: [authGuard] },
  { path: 'order-confirmation/:id', component: OrderConfirmationComponent, canActivate: [authGuard] },
  { path: 'orders', component: OrderHistoryComponent, canActivate: [authGuard] },
  { path: 'orders/:id', component: OrderDetailComponent, canActivate: [authGuard] },
  { path: 'reservations', component: MyBookingsComponent, canActivate: [authGuard] },
  { path: 'reservations/new', component: BookingFormComponent, canActivate: [authGuard] },
  { path: 'profile/loyalty', component: PointsBalanceComponent, canActivate: [authGuard] },
  { path: 'profile', component: PointsBalanceComponent, canActivate: [authGuard] },
  
  { path: 'admin/dashboard', component: DashboardComponent, canActivate: [adminGuard] },
  { path: 'admin/restaurants', component: ManageRestaurantsComponent, canActivate: [adminGuard] },
  { path: 'admin/menus', component: ManageMenusComponent, canActivate: [adminGuard] },
  { path: 'admin/reviews', component: ManageReviewsComponent, canActivate: [adminGuard] },
  { path: 'admin/orders', component: ManageOrdersComponent, canActivate: [adminGuard] },
  { path: 'admin/inventory', component: ManageInventoryComponent, canActivate: [adminGuard] },
  { path: 'admin/reservations', component: ManageReservationsComponent, canActivate: [adminGuard] },
  { path: 'admin/coupons', component: ManageCouponsComponent, canActivate: [adminGuard] },
  { path: 'admin/users', component: ManageUsersComponent, canActivate: [adminGuard] }
];
