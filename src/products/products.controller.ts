import { Controller } from '@nestjs/common';
import { GrpcMethod } from '@nestjs/microservices';
import { ProductsService } from './products.service';
import { Product } from './product.schema';

@Controller()
export class ProductsController {
  constructor(private productService: ProductsService) {}

  // This decorator map the service and method in proto file
  @GrpcMethod('ProductService', 'GetProducts')
  async getProducts(data: any): Promise<{ products: Product[] }> {
    const products = await this.productService.getProducts();
    return { products };
  }

  @GrpcMethod('ProductService', 'AddProduct')
  async addProduct(product: {
    name: string;
    price: number;
    stock: number;
  }): Promise<{
    product: Product;
  }> {
    const newProduct = await this.productService.addProduct(product);
    return { product: newProduct };
  }
}
