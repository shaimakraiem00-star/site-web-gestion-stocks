import { Injectable, signal, computed } from '@angular/core';
import { Product } from './product.service';

export interface CartItem {
  product: Product;
  quantity: number;
}

@Injectable({
  providedIn: 'root'
})
export class CartService {

  private cartItems = signal<CartItem[]>(this.loadCart());

  cartCount = computed(() => this.cartItems().reduce((acc, item) => acc + item.quantity, 0));

  cartTotal = computed(() => this.cartItems());

  constructor() { }

  private loadCart(): CartItem[] {
    const saved = localStorage.getItem('cart');
    return saved ? JSON.parse(saved) : [];
  }

  private saveCart(items: CartItem[]) {
    localStorage.setItem('cart', JSON.stringify(items));
    this.cartItems.set(items);
  }

  addItem(product: Product, quantity: number) {
    const currentItems = this.cartItems();
    const existingItem = currentItems.find(item => item.product.id === product.id);

    if (existingItem) {
      existingItem.quantity += quantity;
      // Create new array reference to trigger signal update
      this.saveCart([...currentItems]);
    } else {
      this.saveCart([...currentItems, { product, quantity }]);
    }
  }

  removeItem(productId: number) {
    const filtered = this.cartItems().filter(item => item.product.id !== productId);
    this.saveCart(filtered);
  }

  clear() {
    this.saveCart([]);
  }

  getItems() {
    return this.cartItems;
  }

  getCount() {
    return this.cartCount();
  }
}
