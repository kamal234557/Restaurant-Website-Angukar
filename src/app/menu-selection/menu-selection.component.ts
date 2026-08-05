import { NgFor, NgIf } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-menu-selection',
  standalone: true,
  imports: [NgFor,NgIf],
  templateUrl: './menu-selection.component.html',
  styleUrl: './menu-selection.component.css'
})
export class MenuSelectionComponent {
  showVeg = false;
  showNonVeg = false;
  expanded = true;

  section = {
    title: 'Other',
    items: [
      {
        name: 'Item 6',
        rating: 0,
        price: 1904.76,
        isVeg: true,
        image: 'https://isthara-prod-mig.s3.ap-south-1.amazonaws.com/isthara-prod/food-court/492744c1767100957412Mlr-12-Shanghai%20Kitchen.png'
      }
    ]
  };

  toggleVeg() {
    this.showVeg = !this.showVeg;
    this.showNonVeg = false;
  } 

  toggleNonVeg() {
    this.showNonVeg = !this.showNonVeg;
    this.showVeg = false;
  }

  get filteredItems() {
    if (this.showVeg) {
      return this.section.items.filter(i => i.isVeg);
    }
    if (this.showNonVeg) {
      return this.section.items.filter(i => !i.isVeg);
    }
    return this.section.items;
  }

}
