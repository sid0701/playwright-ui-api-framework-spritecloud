import { type APIRequestContext, type APIResponse } from '@playwright/test';
import { NewCart } from '../schemas/cart-schema';

export class CartClient {
  constructor(private readonly request: APIRequestContext) {}

  addCart(newCart: NewCart): Promise<APIResponse> {
    return this.request.post('/carts/add', { data: newCart });
  }
}
