import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Linen } from './linen';

describe('Linen', () => {
  let component: Linen;
  let fixture: ComponentFixture<Linen>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Linen]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Linen);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
