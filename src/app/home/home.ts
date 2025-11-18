import { Component } from '@angular/core';
import { Product } from '../components/product/product';
import { Navbar } from '../navbar/navbar';
import { Category } from '../category/category';
import { Footer } from '../footer/footer';

@Component({
  selector: 'app-home',
  imports: [Product, Navbar ,Category , Footer],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {

}
