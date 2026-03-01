import { ComponentFixture, TestBed } from '@angular/core/testing';

import { YesterdaysWeatherComponent } from './yesterdays-weather.component';

describe('YesterdaysWeatherComponent', () => {
  let component: YesterdaysWeatherComponent;
  let fixture: ComponentFixture<YesterdaysWeatherComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [YesterdaysWeatherComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(YesterdaysWeatherComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
