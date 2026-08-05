import { Routes } from '@angular/router';
import { RestaurantComponent } from './restuartant/restuartant.component';
import { RestaurantDetailComponent } from './restaurant-detail/restaurant-detail.component';
import { CuisineDetailComponent } from './cuisine-detail/cuisine-detail.component';

export const routes: Routes = [
   {
    path: '',
    component: RestaurantComponent
  },
  {
    path:'restaurant',
    component:RestaurantDetailComponent
  },
  {
    path:'cuisine',
    component:CuisineDetailComponent
  }
];