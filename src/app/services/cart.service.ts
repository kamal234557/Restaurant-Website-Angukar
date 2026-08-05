import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CartService {

  private cartItems: any[] = [];

  private cartItemsSubject = new BehaviorSubject<any[]>([]);
  cartItems$ = this.cartItemsSubject.asObservable();

  addItem(item: any) {
    const existing = this.cartItems.find(i => i.name === item.name);

    if (existing) {
      existing.quantity = item.quantity;
    } else {
      this.cartItems.push({ ...item });
    }

    this.cartItemsSubject.next([...this.cartItems]);
  }

  removeItem(item: any) {
    this.cartItems = this.cartItems.filter(i => i.name !== item.name);
    this.cartItemsSubject.next([...this.cartItems]);
  }
}
