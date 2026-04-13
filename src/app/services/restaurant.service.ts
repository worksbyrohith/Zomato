import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, map, of } from 'rxjs';
import { environment } from '../../environments/environment';
import {
  Restaurant,
  MenuItem,
  Reservation,
  ReservationCreateDto,
  Review,
  ReviewCreateDto,
  Recommendation
} from '../models/interfaces';

@Injectable({
  providedIn: 'root'
})
export class RestaurantService {
  private http = inject(HttpClient);
  private readonly reviewStoragePrefix = 'restaurant_reviews_';
  private readonly reservationStoragePrefix = 'restaurant_reservations_';

  getRestaurants(): Observable<Restaurant[]> {
    return this.http.get<Restaurant[]>(`${environment.apiUrl}/restaurants`);
  }

  getRestaurantById(id: number): Observable<Restaurant> {
    return this.http.get<Restaurant>(`${environment.apiUrl}/restaurants/${id}`);
  }
  
  getMenuByRestaurant(restaurantId: number): Observable<MenuItem[]> {
    return this.http.get<MenuItem[]>(`${environment.apiUrl}/menuitems/restaurant/${restaurantId}`);
  }

  getReviewsByRestaurant(restaurantId: number): Observable<Review[]> {
    return this.http
      .get<Review[]>(`${environment.apiUrl}/restaurants/${restaurantId}/reviews`)
      .pipe(
        catchError(() => of(this.getLocalReviews(restaurantId))),
        map((reviews) =>
          reviews
            .map((review) => ({
              ...review,
              createdAt: new Date(review.createdAt)
            }))
            .sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt))
        )
      );
  }

  createReview(payload: ReviewCreateDto, userId: number): Observable<Review> {
    return this.http
      .post<Review>(`${environment.apiUrl}/restaurants/${payload.restaurantId}/reviews`, payload)
      .pipe(catchError(() => of(this.saveLocalReview(payload, userId))));
  }

  getReservationsByRestaurant(restaurantId: number): Observable<Reservation[]> {
    return this.http
      .get<Reservation[]>(`${environment.apiUrl}/restaurants/${restaurantId}/reservations`)
      .pipe(
        catchError(() => of(this.getLocalReservations(restaurantId))),
        map((reservations) =>
          reservations.map((reservation) => ({
            ...reservation,
            reservationDateTime: new Date(reservation.reservationDateTime),
            createdAt: new Date(reservation.createdAt)
          }))
        )
      );
  }

  createReservation(payload: ReservationCreateDto, userId: number, customerName: string): Observable<Reservation> {
    return this.http
      .post<Reservation>(`${environment.apiUrl}/restaurants/${payload.restaurantId}/reservations`, payload)
      .pipe(catchError(() => of(this.saveLocalReservation(payload, userId, customerName))));
  }

  getPersonalizedRecommendations(restaurantId: number, userId: number): Observable<Recommendation[]> {
    return this.getMenuByRestaurant(restaurantId).pipe(
      map((menuItems) => this.buildRecommendations(menuItems, restaurantId, userId))
    );
  }

  // Admin Methods
  createRestaurant(data: any): Observable<Restaurant> {
    return this.http.post<Restaurant>(`${environment.apiUrl}/restaurants`, data);
  }

  updateRestaurant(id: number, data: any): Observable<any> {
    return this.http.put(`${environment.apiUrl}/restaurants/${id}`, data);
  }

  deleteRestaurant(id: number): Observable<any> {
    return this.http.delete(`${environment.apiUrl}/restaurants/${id}`);
  }

  createMenuItem(data: any): Observable<MenuItem> {
    return this.http.post<MenuItem>(`${environment.apiUrl}/menuitems`, data);
  }
  
  updateMenuItem(id: number, data: any): Observable<any> {
    return this.http.put(`${environment.apiUrl}/menuitems/${id}`, data);
  }
  
  toggleMenuItemAvailability(id: number): Observable<any> {
    return this.http.patch(`${environment.apiUrl}/menuitems/${id}/availability`, {});
  }

  private getLocalReviews(restaurantId: number): Review[] {
    const raw = localStorage.getItem(`${this.reviewStoragePrefix}${restaurantId}`);
    return raw ? JSON.parse(raw) : [];
  }

  private saveLocalReview(payload: ReviewCreateDto, userId: number): Review {
    const storageKey = `${this.reviewStoragePrefix}${payload.restaurantId}`;
    const reviews = this.getLocalReviews(payload.restaurantId);
    const generatedId = reviews.length > 0 ? Math.max(...reviews.map((r) => r.reviewId)) + 1 : 1;

    const review: Review = {
      reviewId: generatedId,
      restaurantId: payload.restaurantId,
      userId,
      userName: 'Customer',
      rating: payload.rating,
      comment: payload.comment,
      isVerified: !!payload.orderId,
      authenticityScore: payload.orderId ? 95 : 72,
      createdAt: new Date()
    };

    localStorage.setItem(storageKey, JSON.stringify([review, ...reviews]));
    return review;
  }

  private getLocalReservations(restaurantId: number): Reservation[] {
    const raw = localStorage.getItem(`${this.reservationStoragePrefix}${restaurantId}`);
    return raw ? JSON.parse(raw) : [];
  }

  private saveLocalReservation(payload: ReservationCreateDto, userId: number, customerName: string): Reservation {
    const storageKey = `${this.reservationStoragePrefix}${payload.restaurantId}`;
    const reservations = this.getLocalReservations(payload.restaurantId);
    const generatedId = reservations.length > 0 ? Math.max(...reservations.map((r) => r.reservationId)) + 1 : 1;

    const reservation: Reservation = {
      reservationId: generatedId,
      restaurantId: payload.restaurantId,
      userId,
      customerName,
      reservationDateTime: payload.reservationDateTime,
      numberOfGuests: payload.numberOfGuests,
      specialRequest: payload.specialRequest,
      status: 'Confirmed',
      createdAt: new Date()
    };

    localStorage.setItem(storageKey, JSON.stringify([reservation, ...reservations]));
    return reservation;
  }

  private buildRecommendations(menuItems: MenuItem[], restaurantId: number, userId: number): Recommendation[] {
    const reviews = this.getLocalReviews(restaurantId).filter((review) => review.userId === userId);
    const preferredKeywords = this.getKeywordSignals(reviews.map((review) => review.comment));

    return menuItems
      .filter((item) => item.isAvailable)
      .map((item) => {
        const loweredName = `${item.name} ${item.description || ''}`.toLowerCase();
        const keywordMatches = preferredKeywords.filter((keyword) => loweredName.includes(keyword)).length;
        const confidence = Math.min(98, 60 + keywordMatches * 12 + Math.floor((100 - Math.min(item.price, 1000)) / 50));

        return {
          menuItem: item,
          confidence,
          reason:
            keywordMatches > 0
              ? `Matches your preference for ${preferredKeywords.slice(0, 2).join(', ')}`
              : 'Trending pick with high value and availability'
        };
      })
      .sort((a, b) => b.confidence - a.confidence)
      .slice(0, 4);
  }

  private getKeywordSignals(comments: string[]): string[] {
    const stopWords = new Set(['the', 'and', 'was', 'with', 'very', 'for', 'this', 'that', 'have', 'from']);
    const words = comments
      .join(' ')
      .toLowerCase()
      .split(/[^a-z]+/)
      .filter((word) => word.length > 3 && !stopWords.has(word));

    const frequency = words.reduce<Record<string, number>>((acc, word) => {
      acc[word] = (acc[word] || 0) + 1;
      return acc;
    }, {});

    return Object.entries(frequency)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3)
      .map(([word]) => word);
  }
}
