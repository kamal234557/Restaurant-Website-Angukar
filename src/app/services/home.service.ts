import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class HomeService {
  private baseUrl ='https://api.isthara.com/foodcourt/user/ist/getHomedata';

  constructor(private http: HttpClient) {}
  getFoodCourts(){
    return this.http.get('https://api.isthara.com/foodcourt/foodCourt/ist/publicFoodCourts');
  }
  
  getHomeData(foodCourtId: string) {
    const url = `${this.baseUrl}/${foodCourtId}`;
    console.log('CALLING URL:', url);
    return this.http.post<any>(url, {});
  }

searchItem(payload:any){
    return this.http.put(`https://api.isthara.com/foodcourt/menu/ist/v1/search/items`,payload);
  } 
}
