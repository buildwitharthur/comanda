import { z } from 'zod';
import { publicUserSchema } from './public-user-schema.js';

export const listUsersResponseSchema = z.array(publicUserSchema);
