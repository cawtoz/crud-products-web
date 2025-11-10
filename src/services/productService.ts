import type { Product, CreateProductDTO } from '../types/Product';
import { api } from '../api';

const baseUrl = '/products';

export const productService = {
  async getAllProducts(): Promise<Product[]> {
    const response = await api.get<Product[]>(baseUrl);
    return response.data;
  },

  async createProduct(product: CreateProductDTO): Promise<Product> {
    const response = await api.post<Product>(baseUrl, product);
    return response.data;
  },

  async deleteProduct(id: number): Promise<void> {
    await api.delete(`${baseUrl}/${id}`);
  },
};
