import { ChangeDetectionStrategy, Component, computed, input, signal } from '@angular/core';
import { Product } from './product';

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.html',
  styleUrl: './product-list.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductList {
  products = input.required<Product[]>();
  pageSize = input(10);

  currentPage = signal(1);

  totalPages = computed(() => Math.ceil(this.products().length / this.pageSize()));

  pages = computed(() => Array.from({ length: this.totalPages() }, (_, i) => i + 1));

  paginatedProducts = computed(() => {
    const start = (this.currentPage() - 1) * this.pageSize();
    return this.products().slice(start, start + this.pageSize());
  });

  goToPage(page: number): void {
    this.currentPage.set(page);
  }

  prevPage(): void {
    this.currentPage.update((p) => p - 1);
  }

  nextPage(): void {
    this.currentPage.update((p) => p + 1);
  }
}
