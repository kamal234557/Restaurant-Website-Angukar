import { NgFor, NgIf } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-restaurant-card',
  standalone: true,
  imports: [NgFor],
  templateUrl: './restaurant-card.component.html',
  styleUrl: './restaurant-card.component.css'
})
export class RestaurantCardComponent {

  @Input() restaurant: any;
  @Input() foodCourtId!: string;
  @Input() vendorid!: string;
  
  // @Output() selectRestaurant = new EventEmitter<string>();

  constructor(private router: Router) {}
  
onCardClick(r: any) {
  console.log('CLICKED RESTAURANT OBJECT 👉', r);

  if (!r) {
    console.error('Restaurant object missing');
    return;
  }

  this.router.navigate(['/restaurant'], {
    queryParams: {
      foodCourtId: this.foodCourtId,
      vendorId: this.vendorid // adjust key if needed
    }
  });
}
}

