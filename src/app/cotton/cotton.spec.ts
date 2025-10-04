import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Cotton } from './cotton';

describe('Cotton', () => {
  let component: Cotton;
  let fixture: ComponentFixture<Cotton>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Cotton]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Cotton);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
