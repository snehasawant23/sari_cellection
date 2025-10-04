import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Banarasi } from './banarasi';

describe('Banarasi', () => {
  let component: Banarasi;
  let fixture: ComponentFixture<Banarasi>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Banarasi]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Banarasi);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
