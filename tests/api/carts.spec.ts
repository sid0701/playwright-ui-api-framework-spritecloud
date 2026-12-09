import { LoginResponseSchema } from '../../api/schemas/auth-schema';
import { type NewCart, CartSchema } from '../../api/schemas/cart-schema';
import { env } from '../../config/env';
import { HTTP_STATUS } from '../../constants/api';
import { test, expect } from '../../fixtures/api-fixtures';
import { PRODUCTS } from '../../test-data/api/products';

test('creates a cart with 3 products for the same logged in user id and validates its content', async ({
  cartClient,
  authClient,
}) => {
  const { username, password } = env.api;
  const loginResponse = await authClient.login(username, password);
  expect(loginResponse.status()).toBe(HTTP_STATUS.ok);
  const session = LoginResponseSchema.parse(await loginResponse.json());
  const userId = session.id;

  const newCart: NewCart = {
    userId: userId,
    products: [
      { id: PRODUCTS.chanelNoir.id, quantity: 2 },
      { id: PRODUCTS.essenceMascara.id, quantity: 3 },
      { id: PRODUCTS.redLipstick.id, quantity: 5 },
    ],
  };
  const cartResponse = await cartClient.addCart(newCart);
  expect(cartResponse.status()).toBe(HTTP_STATUS.created);

  const cart = CartSchema.parse(await cartResponse.json());
  expect(cart.products.length).toBeGreaterThan(0);
  let total = 0,
    discountedTotal = 0;

  for (let i = 0; i < cart.products.length; i++) {
    const currentProduct = cart.products[i];
    expect(currentProduct.id).toBe(newCart.products[i].id);
    expect(currentProduct.quantity).toBe(newCart.products[i].quantity);
    expect(currentProduct.total).toBeCloseTo(currentProduct.price * currentProduct.quantity, 2);
    discountedTotal += currentProduct.discountedPrice;
    total += currentProduct.total;
  }

  expect(cart.total).toBeCloseTo(total, 2);
  expect(cart.discountedTotal).toBeCloseTo(discountedTotal, 2);
  expect(cart.userId).toBe(userId);
  expect(cart.totalProducts).toBe(newCart.products.length);
  const totalQuantity = newCart.products.reduce((sum, item) => sum + item.quantity, 0);
  expect(cart.totalQuantity).toBe(totalQuantity);
});
