import { z } from 'zod';

export const ProductSchema = z.object({
  id: z.number().int().positive(),
  title: z.string().min(1),
  description: z.string().min(1),
  category: z.string().min(1),
  price: z.number().positive(),
  discountPercentage: z.number().nonnegative(),
  rating: z.number().nonnegative(),
  tags: z.array(z.string()),
  brand: z.string().min(1),
  sku: z.string().min(1),
  weight: z.number().positive(),
  dimensions: z.object({}),
  warrantyInformation: z.string().min(1),
  shippingInformation: z.string().min(1),
  availabilityStatus: z.string(),
  reviews: z.array(z.object()),
  returnPolicy: z.string().min(1),
  minimumOrderQuantity: z.number().int().positive(),
});
export type Product = z.infer<typeof ProductSchema>;

export const DeletedProductSchema = ProductSchema.extend({
  isDeleted: z.literal(true),
  deletedOn: z.iso.datetime(),
});
export type DeletedProduct = z.infer<typeof DeletedProductSchema>;
