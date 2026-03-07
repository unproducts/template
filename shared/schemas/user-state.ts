import { z } from 'zod';

const userStateFields = {
  userId: z.string().uuid(),
  isOnboarded: z.boolean(),
};

export const userStateSchema = z.object(userStateFields);
export type UserStateSchema = z.infer<typeof userStateSchema>;
