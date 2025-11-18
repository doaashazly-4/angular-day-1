import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-product',
  templateUrl: './product.component.html',
  styleUrls: ['./product.component.css']
})
export class Product {
  @Input() name: string = '';
  @Input() image: string = '';
  @Input() description: string = '';
}
