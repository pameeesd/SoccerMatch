import { z } from 'zod';

export const forgotPasswordSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, 'El correo electrónico es requerido')
    .email('Correo electrónico inválido'),
});

export type ForgotPasswordFormData = z.infer<typeof forgotPasswordSchema>;
