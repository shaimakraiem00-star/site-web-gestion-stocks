import { Injectable } from '@angular/core';

export interface CartItem {
  productId: number;
  title: string;
  quantity: number;
  supplierId?: number;
}

@Injectable({ providedIn: 'root' })
export class CartService {
  private storageKey = 'cart_items';
  private items: CartItem[] = [];

  constructor() {
    this.load();
  }

  private load(): void {
    const raw = localStorage.getItem(this.storageKey);
    this.items = raw ? JSON.parse(raw) : [];
  }

  private save(): void {
    localStorage.setItem(this.storageKey, JSON.stringify(this.items));
  }

  getItems(): CartItem[] {
    return this.items;
  }

  addItem(item: CartItem): void {
    const existing = this.items.find(i => i.productId === item.productId);
    if (existing) {
      existing.quantity += item.quantity;
    } else {
      this.items.push(item);
    }
    this.save();
  }

  removeItem(productId: number): void {
    this.items = this.items.filter(i => i.productId !== productId);
    this.save();
  }

  clear(): void {
    this.items = [];
    this.save();
  }

  getTotalCount(): number {
    return this.items.reduce((sum, i) => sum + i.quantity, 0);
  }
}
