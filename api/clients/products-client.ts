import { type APIRequestContext, type APIResponse } from '@playwright/test';

export class ProductsClient {
  constructor(private readonly request: APIRequestContext) { }

  getProduct(productId: number): Promise<APIResponse> {
    return this.request.get(`/products/${productId}`);
  }

  deleteProduct(productId: number): Promise<APIResponse> {
    return this.request.delete(`/products/${productId}`);
  }
}
