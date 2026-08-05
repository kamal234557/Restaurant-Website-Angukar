import { Component, Input } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Location } from '@angular/common';
import { RestaurantHeaderComponent } from '../restaurant-header/restaurant-header.component';
import { MenuSelectionComponent } from '../menu-selection/menu-selection.component';
import { HomeService } from '../services/home.service';

@Component({
  selector: 'app-restaurant-detail',
  standalone: true,
  imports: [RestaurantHeaderComponent, MenuSelectionComponent],
  templateUrl: './restaurant-detail.component.html',
  styleUrl: './restaurant-detail.component.css'
})
export class RestaurantDetailComponent {

  foodCourtId!: string;
  vendorId!: string;
  restaurants :any[]=[];
  restaurant: any = null; 

  constructor(
    private route: ActivatedRoute,
    private location: Location,
    private homeService:HomeService
  ) {}

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
    this.foodCourtId = params['foodCourtId'];
    this.vendorId = params['vendorId'];

    console.log('PARAMS CHANGED', this.foodCourtId, this.vendorId);

     if (!this.foodCourtId && !this.vendorId) {
      this.location.back();
     return;
     }
     this.loadHomeData(this.foodCourtId);
  });
}

  loadHomeData(foodCourtId: string) {

    this.homeService.getHomeData(foodCourtId).subscribe({
      next: (res: any) => {
        const data = res?.data;

        this.restaurants = data?.vendordata || [];
        this.restaurant = this.restaurants.find(
        r => r.vendorid === this.vendorId  
        );

        console.log('selected restaurant:', this.restaurant)
      },
    });
  }

  onSearch(value: string) {
    console.log('Search value:', value);
  }

  goBack() {
    this.location.back();
  }
}