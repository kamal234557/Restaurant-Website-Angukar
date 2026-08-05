import { NgFor, NgIf } from '@angular/common';
import { Component, Input, OnInit } from '@angular/core';
import { HomeService } from '../services/home.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-cuisine',
  standalone: true,
  imports: [NgFor, NgIf],
  templateUrl: './cuisine.component.html',
  styleUrl: './cuisine.component.css'
})
export class CuisineComponent{

  @Input() cuisinelist: any[] =[];
  items:any[]=[];

  constructor(private homeService: HomeService,
  private router:Router
  ) {}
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
  onClickCard(r:any){
    this.router.navigate(['/cuisine'],{
      
    });
  }
}

