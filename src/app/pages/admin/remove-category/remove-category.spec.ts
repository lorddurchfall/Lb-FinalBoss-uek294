import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RemoveCategory } from './remove-category';

describe('RemoveCategory', () => {
  let component: RemoveCategory;
  let fixture: ComponentFixture<RemoveCategory>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RemoveCategory],
    }).compileComponents();

    fixture = TestBed.createComponent(RemoveCategory);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
