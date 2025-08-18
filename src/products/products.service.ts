import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Product } from './product.schema';

@Injectable()
export class ProductsService {
  constructor(
    @InjectModel(Product.name) private productModel: Model<Product>,
  ) {}

  async getProducts(): Promise<Product[]> {
    return this.productModel.find().exec();
  }

  async addProduct(product: {
    name: string;
    price: number;
    stock: number;
  }): Promise<Product> {
    const newProduct = new this.productModel(product);
    return newProduct.save();
  }

  async getProduct({ id }: { id: string }): Promise<Product> {
    const product = await this.productModel.findById(id).exec();
    return product;
  }

  async updateStock({
    id,
    quantity,
  }: {
    id: string;
    quantity: number;
  }): Promise<{ success: boolean }> {
    const product = await this.productModel.findById(id).exec();
    if (!product) {
      return { success: false };
    }

    product.stock += quantity;
    await product.save();

    return { success: true };
  }
}
