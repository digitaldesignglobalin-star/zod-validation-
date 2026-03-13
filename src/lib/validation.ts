import { z } from "zod";

export const studentSchema = z.object({
  name: z.string().min(2, "Name is required"),

  rollNumber: z.string().min(1, "Roll number required"),

  fatherName: z.string().min(2, "Father name required"),

  motherName: z.string().min(2, "Mother name required"),

  email: z.string().email("Invalid email"),

  phone: z.string().regex(/^[0-9]{10}$/, "Phone must be 10 digits"),

  schoolName: z.string().min(2, "School name required"),

  address: z.string().min(10, "Address too short"),

  standard: z.coerce
    .number()
    .min(1, "Standard must be between 1 and 12")
    .max(12, "Standard must be between 1 and 12"),

  fatherSalary: z.coerce
  .number()
  .min(1, "Father salary is required"),

  fatherStatus: z.enum(["service", "retired"]),

  motherProfession: z.string().min(2, "Profession required"),
});

export type StudentFormData = z.infer<typeof studentSchema>;