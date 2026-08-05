import { Component, Input } from '@angular/core';
import { HomeService } from '../services/home.service';
import { NgFor } from '@angular/common';
import { Location } from '@angular/common';

@Component({
  selector: 'app-cuisine-detail',
  standalone: true,
  imports: [NgFor],
  templateUrl: './cuisine-detail.component.html',
  styleUrl: './cuisine-detail.component.css'
})
export class CuisineDetailComponent{
  items:any[]=[];
  searchText = '';
   name = 'Other';
   rating = 0;
  constructor(private homeService:HomeService,
    private location: Location){}
  ngOnInit(){
    this.search();
  }
   search(){
    const payload = {
      cuisineCategory:"other",
      foodCourtId:"d01e8fdc-e21b-11f0-b0e0-024d9959caad",
      itemType:null,
      mealCategory:null,
      name:""
    }
    this.homeService.searchItem(payload)
    .subscribe({
      next:(res:any)=>{
        console.log("SUCCESS", res);
        this.items = res?.data || res ;
      },
      error:(err:any)=>{
        console.log("ERROR", err);
      }
    });

  }
  goBack() {
    this.location.back();
  }
  onSearch() {
    
  }
}


