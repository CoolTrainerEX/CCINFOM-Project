import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RoutesSearch } from './routes-search';

describe('RoutesSearch', () => {
  let component: RoutesSearch;
  let fixture: ComponentFixture<RoutesSearch>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RoutesSearch]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RoutesSearch);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
