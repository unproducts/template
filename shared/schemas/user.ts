import { z } from 'zod';
import { supplimentalFields } from './_base';

const userSchemaFields = {
  ...supplimentalFields,
  name: z.string().min(1),
  email: z.string().email(),
  password: z.string().min(1),
  // TODO(BEFORE-DEPLOY): Add password validation
  //   password: z
  //     .string()
  //     .min(8, { message: 'Password must be at least 8 characters long' })
  //     .regex(/[a-z]/, { message: 'Password must have at least one lowercase letter' })
  //     .regex(/[A-Z]/, { message: 'Password must have at least one uppercase letter' })
  //     .regex(/[0-9]/, { message: 'Password must have at least one number' })
  //     .regex(/[^A-Za-z0-9]/, { message: 'Password must have at least one special character' }),
} as const;

export const userSchema = z.object(userSchemaFields);
export type UserSchema = z.infer<typeof userSchema>;

export const loginSchema = z.object({
  email: userSchemaFields.email,
  password: userSchemaFields.password,
});
export type LoginSchema = z.infer<typeof loginSchema>;

export const signupSchema = z
  .object({
    name: userSchemaFields.name,
    email: userSchemaFields.email,
    password: userSchemaFields.password,
    passwordConfirm: userSchemaFields.password,
  })
  .refine((data) => data.password === data.passwordConfirm, {
    message: 'Passwords do not match',
    path: ['passwordConfirm'],
  });
export type SignupSchema = z.infer<typeof signupSchema>;
