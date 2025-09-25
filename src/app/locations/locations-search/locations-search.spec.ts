import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LocationsSearch } from './locations-search';

describe('LocationsSearch', () => {
  let component: LocationsSearch;
  let fixture: ComponentFixture<LocationsSearch>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LocationsSearch]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LocationsSearch);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
