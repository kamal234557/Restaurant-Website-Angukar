import {  NgFor, NgIf } from '@angular/common';
import { Component, Input, OnInit } from '@angular/core';
import { HomeService } from '../services/home.service';
import { NavbarComponent } from '../navbar/navbar.component';
import { SpotlightComponent } from '../spotlight/spotlight.component';
import { FooterComponent } from '../footer/footer.component';
import { CuisineComponent } from '../cuisine/cuisine.component';
import { RestaurantCardComponent } from '../restaurant-card/restaurant-card.component';

@Component({
  selector: 'app-restaurant',
  standalone: true,
  imports: [NgIf,NgFor, NavbarComponent, SpotlightComponent, FooterComponent, CuisineComponent,RestaurantCardComponent],
  templateUrl: './restuartant.component.html',
  styleUrl: './restuartant.component.css'
})
export class RestaurantComponent {


  loading = false;
  foodCourts: any[] = [];
  selectedFoodCourtId = '';

  spotlightItems: any[] = [];
  cuisineList: any[] = [];
  restaurants:any[]=[];
  menuItems:any[]=[];

  constructor(
    private homeService: HomeService,
  ) { }

  ngOnInit() {
    this.loadFoodCourts();
    console.log("Executed")
  }

  loadFoodCourts() {
    this.homeService.getFoodCourts().subscribe((res: any) => {
      this.foodCourts = res?.data || [];

      if (this.foodCourts.length > 0) {
        const first = this.foodCourts[0];

        this.selectedFoodCourtId = first.foodCourtId;

        this.loadHomeData(this.selectedFoodCourtId);
      }
    });
  }

  onLocationChange(foodCourtId: string) {
    const selected = this.foodCourts.find(
      fc => fc.foodCourtId === foodCourtId
    );

    this.selectedFoodCourtId = foodCourtId;

    this.loadHomeData(foodCourtId);
  }

  loadHomeData(foodCourtId: string) {
    this.loading = true;

    this.homeService.getHomeData(foodCourtId).subscribe({
      next: (res: any) => {

        this.spotlightItems = res?.data?.trendingtodayList || [];
        this.cuisineList = res?.data?.cuisineList || [];
        this.restaurants = res?.data?.vendordata || [];
        this.loading = false;
      },
      error: () => this.loading = false
    });
  } 


} 