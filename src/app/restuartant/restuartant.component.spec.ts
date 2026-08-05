import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RestaurantComponent} from './restuartant.component';

describe('RestuartantComponent', () => {
  let component: RestaurantComponent;
  let fixture: ComponentFixture<RestaurantComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RestaurantComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(RestaurantComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
