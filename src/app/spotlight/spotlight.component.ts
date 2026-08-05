import { NgFor, NgIf } from '@angular/common';
import { Component, Input, OnInit } from '@angular/core';
import { CartService } from '../services/cart.service';
import { HomeService } from '../services/home.service';

@Component({
  selector: 'app-spotlight',
  standalone: true,
  imports: [NgFor, NgIf],
  templateUrl: './spotlight.component.html',
  styleUrl: './spotlight.component.css'
})
export class SpotlightComponent{

  spotlightItems: any[] = [];

  constructor(
    private cartService: CartService,
    private homeService: HomeService
  ) {}

   @Input() items:any[]=[]; 


  scrollLeft(container: HTMLElement) {
    container.scrollBy({ left: -300, behavior: 'smooth' });
  }

  scrollRight(container: HTMLElement) {
    container.scrollBy({ left: 300, behavior: 'smooth' });
  }


  addItem(item: any) {
    item.quantity = 1;
    this.cartService.addItem(item);
  }

  increase(item: any) {
    item.quantity++;
    this.cartService.addItem(item);
  }

  decrease(item: any) {
    item.quantity--;
    if (item.quantity <= 0) {
      item.quantity = 0;
      this.cartService.removeItem(item);
    } else {
      this.cartService.addItem(item);
    }
  }
}

