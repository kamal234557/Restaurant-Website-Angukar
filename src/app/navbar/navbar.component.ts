import { JsonPipe, NgFor } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [NgFor],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent {
  @Input() foodCourts: any[] = [];

  @Output() locationChanged = new EventEmitter<string>();


  ngOnInit(){
    console.log(this.foodCourts)
  }
  onChange(event: Event) {
    const foodCourtId = (event.target as HTMLSelectElement).value;
    this.locationChanged.emit(foodCourtId);
  }
}   
