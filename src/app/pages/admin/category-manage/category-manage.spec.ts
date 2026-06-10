import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CategoryManage } from './category-manage';

describe('CategoryManage', () => {
  let component: CategoryManage;
  let fixture: ComponentFixture<CategoryManage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CategoryManage],
    }).compileComponents();

    fixture = TestBed.createComponent(CategoryManage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
