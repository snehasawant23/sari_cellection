import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Silk } from './silk';

describe('Silk', () => {
  let component: Silk;
  let fixture: ComponentFixture<Silk>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Silk]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Silk);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
