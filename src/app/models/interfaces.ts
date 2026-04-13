export interface User { userId: number; name: string; email: string; role: string; loyaltyPoints: number; }
export interface AuthResponse { token: string; role: string; userId: number; }
export interface Restaurant { restaurantId: number; name: string; ownerDetails: string; status: boolean; address: string; phone: string; rating: number; reviewCount: number; }
export interface MenuItem { itemId: number; restaurantId: number; name: string; description: string; price: number; stock: number; category: string; isAvailable: boolean; }
export interface Order { orderId: number; userId: number; restaurantId: number; totalAmount: number; status: string; paymentInfo: string; items: OrderItem[]; pointsEarned: number; }
export interface OrderItem { orderItemId: number; menuItemId: number; quantity: number; unitPrice: number; }
export interface OrderCreateDto { restaurantId: number; items: any[]; deliveryAddress: string; }
export interface Review { reviewId: number; restaurantId: number; userId: number; rating: number; comment: string; isVerified: boolean; ownerResponse?: string; }
export interface Reservation { reservationId: number; restaurantId: number; userId: number; date: Date; partySize: number; status: string; }
export interface Coupon { code: string; discountPercent: number; isActive: boolean; }
