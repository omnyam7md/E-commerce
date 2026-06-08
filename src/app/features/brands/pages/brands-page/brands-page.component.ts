import { Component, inject, OnInit } from '@angular/core';
import { BrandsService } from '../../services/brands.service';
import { SectionHeaderComponent } from "../../../../shared/section-header/section-header.component";
import { LoadingSpinnerComponent } from "../../../../shared/loading-spinner/loading-spinner.component";
import { Router } from '@angular/router';

@Component({
  selector: 'app-brands-page',
  imports: [SectionHeaderComponent, LoadingSpinnerComponent],
  templateUrl: './brands-page.component.html',
  styleUrl: './brands-page.component.css',
})
export class BrandsPageComponent implements OnInit{

  
  public readonly brandsService = inject(BrandsService);
  public readonly router = inject (Router);


  ngOnInit(): void {
    this.getAllBrands()
  }
  getAllBrands():void {
    this.brandsService.getAllBrands()
    }


    goToBrand(brandId: string) {
  this.router.navigate(['/products'], {
    queryParams: {
      brand: brandId
    }
  });
}
}
