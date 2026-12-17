import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RoutingParameter } from './routing-parameter';

describe('RoutingParameter', () => {
  let component: RoutingParameter;
  let fixture: ComponentFixture<RoutingParameter>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RoutingParameter],
    }).compileComponents();

    fixture = TestBed.createComponent(RoutingParameter);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
