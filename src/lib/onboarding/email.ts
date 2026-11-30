import { z } from "zod";

export const isEmailAddress = (value: string): boolean => z.email().safeParse(value).success;
