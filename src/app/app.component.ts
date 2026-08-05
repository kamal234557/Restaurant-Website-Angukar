import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HomeService } from './services/home.service';
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
  // template: `<router-outlet></router-outlet>`
})
export class AppComponent {

  ngOnInit(){
    console.log("executed")
  }

}