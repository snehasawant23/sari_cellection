import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Chanderi } from './chanderi';

describe('Chanderi', () => {
  let component: Chanderi;
  let fixture: ComponentFixture<Chanderi>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Chanderi]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Chanderi);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
