import z from "zod";
import { GenderType } from "../../DB/models/user.model";

export const signUpSchema = {
  body: z
    .object({
      userName: z.string().min(3).max(20).trim(),
      email: z.email(),
      password: z.string().regex(/^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/),
      confirmPassword: z.string(),
      age: z.number().min(18).max(100),
      address: z.string().min(3).max(100).trim(),
      phone: z.string(),
      gender: z.enum([GenderType.Male, GenderType.Female]),
    })
    .required()
    .superRefine((data, ctx) => {
      if (data.password !== data.confirmPassword) {
        ctx.addIssue({
          code: "custom",
          path: ["confirmPassword"],
          message: "Passwords do not match",
        });
      }
    }),
};

export type signUpSchemaType = z.infer<typeof signUpSchema.body>;
