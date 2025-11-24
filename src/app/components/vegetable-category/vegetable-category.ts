import { Component, Input } from '@angular/core';
import { ProductCategory } from '../../models/product.model';

@Component({
  selector: 'app-vegetable-category',
  templateUrl: './vegetable-category.html',
  styleUrls: ['./vegetable-category.css'],
  standalone: true
})
export class VegetableCategoryComponent {
  @Input() category!: ProductCategory;
}