import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RouteCustom } from './route-custom';

describe('RouteCustom', () => {
  let component: RouteCustom;
  let fixture: ComponentFixture<RouteCustom>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RouteCustom]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RouteCustom);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
