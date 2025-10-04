import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Kanjivaram } from './kanjivaram';

describe('Kanjivaram', () => {
  let component: Kanjivaram;
  let fixture: ComponentFixture<Kanjivaram>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Kanjivaram]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Kanjivaram);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
