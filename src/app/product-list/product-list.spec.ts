import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ComponentRef } from '@angular/core';
import { ProductList } from './product-list';
import { Product } from './product';

const makeProducts = (count: number): Product[] =>
  Array.from({ length: count }, (_, i) => ({
    id: i + 1,
    name: `Product ${i + 1}`,
    price: (i + 1) * 10,
    description: `Description ${i + 1}`,
  }));

describe('ProductList', () => {
  let fixture: ComponentFixture<ProductList>;
  let component: ProductList;
  let ref: ComponentRef<ProductList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [ProductList] }).compileComponents();
    fixture = TestBed.createComponent(ProductList);
    component = fixture.componentInstance;
    ref = fixture.componentRef;
  });

  it('should create', () => {
    ref.setInput('products', []);
    fixture.detectChanges();
    expect(component).toBeTruthy();
  });

  it('should render all products when count is within page size', () => {
    ref.setInput('products', makeProducts(3));
    fixture.detectChanges();
    const items = fixture.nativeElement.querySelectorAll('.product-card');
    expect(items.length).toBe(3);
  });

  it('should show empty message when no products', () => {
    ref.setInput('products', []);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.product-empty')).toBeTruthy();
  });

  it('should paginate products by pageSize', () => {
    ref.setInput('products', makeProducts(15));
    ref.setInput('pageSize', 5);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelectorAll('.product-card').length).toBe(5);
  });

  it('should hide pagination when all products fit on one page', () => {
    ref.setInput('products', makeProducts(3));
    ref.setInput('pageSize', 10);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.pagination')).toBeNull();
  });

  it('should show pagination when products exceed page size', () => {
    ref.setInput('products', makeProducts(15));
    ref.setInput('pageSize', 5);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.pagination')).toBeTruthy();
  });

  it('should navigate to next page', () => {
    ref.setInput('products', makeProducts(15));
    ref.setInput('pageSize', 5);
    fixture.detectChanges();

    const nextBtn = fixture.nativeElement.querySelector('[aria-label="Next page"]');
    nextBtn.click();
    fixture.detectChanges();

    expect(component.currentPage()).toBe(2);
    expect(fixture.nativeElement.querySelector('.product-name').textContent.trim()).toBe('Product 6');
  });

  it('should navigate to previous page', () => {
    ref.setInput('products', makeProducts(15));
    ref.setInput('pageSize', 5);
    fixture.detectChanges();

    component.goToPage(3);
    fixture.detectChanges();

    const prevBtn = fixture.nativeElement.querySelector('[aria-label="Previous page"]');
    prevBtn.click();
    fixture.detectChanges();

    expect(component.currentPage()).toBe(2);
  });

  it('should disable Previous on first page and Next on last page', () => {
    ref.setInput('products', makeProducts(10));
    ref.setInput('pageSize', 5);
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('[aria-label="Previous page"]').disabled).toBe(true);
    expect(fixture.nativeElement.querySelector('[aria-label="Next page"]').disabled).toBe(false);

    component.goToPage(2);
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('[aria-label="Previous page"]').disabled).toBe(false);
    expect(fixture.nativeElement.querySelector('[aria-label="Next page"]').disabled).toBe(true);
  });

  it('should mark the current page button with aria-current', () => {
    ref.setInput('products', makeProducts(15));
    ref.setInput('pageSize', 5);
    fixture.detectChanges();

    component.goToPage(2);
    fixture.detectChanges();

    const activeBtn = fixture.nativeElement.querySelector('[aria-current="page"]');
    expect(activeBtn?.textContent?.trim()).toBe('2');
  });
});
