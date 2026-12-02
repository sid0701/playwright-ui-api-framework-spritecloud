import { z } from 'zod';

export const LoginResponseSchema = z.object({
  id: z.number().int().positive(),
  username: z.string().min(1),
  email: z.string().min(1),
  firstName: z.string().min(1),
  lastName: z.string().min(1),
  gender: z.string(),
  image: z.string(),
  accessToken: z.string().min(1),
  refreshToken: z.string().min(1),
});
export type LoginResponse = z.infer<typeof LoginResponseSchema>;

export const CurrentUserSchema = LoginResponseSchema.pick({ id: true, username: true });
export type CurrentUser = z.infer<typeof CurrentUserSchema>;
