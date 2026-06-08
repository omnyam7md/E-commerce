import { Component, inject, OnInit } from '@angular/core';
import { CategoriesService } from '../../../categories/services/categories.service';
import { CarouselModule, OwlOptions } from 'ngx-owl-carousel-o';

@Component({
  selector: 'app-categories-slider',
  imports: [CarouselModule],
  templateUrl: './categories-slider.component.html',
  styleUrl: './categories-slider.component.css',
})
export class CategoriesSliderComponent implements OnInit{

public readonly categoriesServices = inject (CategoriesService);

  ngOnInit(): void {
this.getAllCategories() 
 }
  getAllCategories() {
this.categoriesServices.getAllCategories()  }


customOptions: OwlOptions = {
loop: true,
    mouseDrag: true,
    touchDrag: true,
    pullDrag: true,
    dots: false,
    navSpeed: 700,
    autoplay: true,
    autoplaySpeed: 1450,
    autoplayTimeout:1500,
    slideTransition:`linear`,
    navText: ['', ''],
    responsive: {
      0: {
        items: 2
      },
      400: {
        items: 3
      },
      740: {
        items: 6
      },
      940: {
        items: 8
      }
    },
    nav: false
};
}
