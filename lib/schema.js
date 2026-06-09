import { z } from "zod";

export const onboardingSchema = z.object({
  industry: z.string({
    required_error: "Please select an industry",
  }),
  subIndustry: z.string({
    required_error: "Please select a sub-industry",
  }),
  role: z.string().min(2, "Role must be at least 2 characters"),
  experience: z
    .coerce.number()
    .min(0, "Experience must be at least 0 years")
    .max(50, "Experience cannot exceed 50 years"),
  skills: z.array(z.string()).min(1, "Please add at least one skill"),
  bio: z.string().max(500, "Bio must be at most 500 characters").optional(),
});
const coverLetterSchema = z.object({
  companyName: z.string().min(1, "Company name is required"),
  jobTitle: z.string().min(1, "Job title is required"),
  jobDescription: z.string().min(1, "Job description is required"),
});

export default coverLetterSchema;