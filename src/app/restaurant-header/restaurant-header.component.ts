import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, NgModule, Output } from '@angular/core';
import { FormsModule, NgModel } from '@angular/forms';

@Component({
  selector: 'app-restaurant-header',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './restaurant-header.component.html',
  styleUrl: './restaurant-header.component.css'
})
export class RestaurantHeaderComponent {
  @Input() name!: string ;
  @Input() rating : number = 0 ;
  @Input() restaurants:any[]=[];
  
  searchText = ''; 

  @Output() back = new EventEmitter<void>();
  @Output() search = new EventEmitter<string>();

  onSearch() {
    this.search.emit(this.searchText);
  }

}
