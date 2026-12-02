import { z } from 'zod';

export const CartSchema = z.object({
  id: z.number().int().positive(),
  products: z.array(
    z.object({
      id: z.number().int().positive(),
      title: z.string().min(1),
      price: z.number().positive(),
      quantity: z.number().int().positive(),
      total: z.number().positive(),
      discountPercentage: z.number(),
      discountedPrice: z.number(),
    }),
  ),
  total: z.number().positive(),
  discountedTotal: z.number(),
  userId: z.number().int().positive(),
  totalProducts: z.number().int().positive(),
  totalQuantity: z.number().int().positive(),
});
export type Cart = z.infer<typeof CartSchema>;

export const NewCartSchema = z.object({
  userId: z.number().int().positive(),
  products: z.array(
    z.object({
      id: z.number().int().positive(),
      quantity: z.number().int().positive(),
    }),
  ),
});
export type NewCart = z.infer<typeof NewCartSchema>;
