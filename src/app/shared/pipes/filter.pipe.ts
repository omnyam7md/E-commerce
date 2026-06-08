import { Pipe, PipeTransform } from "@angular/core";
import { allProducts } from "../../features/home/interfaces/IAllProductsResponse";

@Pipe({
  name: 'filterItems'
})
export class filterPipe implements PipeTransform {
  transform(items: allProducts[], searchText: string, key: keyof allProducts): allProducts[] {
    if (!items) return [];
    if (!searchText) return items;

    const lowerSearch = searchText.toLowerCase();

    return items.filter(item => {
      const value = item[key];
      return value && value.toString().toLowerCase().includes(lowerSearch);
    });
  }
}
