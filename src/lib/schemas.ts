import { z } from "zod";

import { conjugateNumeric } from "./polish";

const customErrorMap: z.core.$ZodErrorMap = (issue) => {
  // eslint-disable-next-line @typescript-eslint/switch-exhaustiveness-check
  switch (issue.code) {
    case "invalid_type": {
      if (issue.input === undefined) {
        return "To pole jest wymagane";
      }
      break;
    }
    case "too_small": {
      return `To pole musi zawierać co najmniej ${conjugateNumeric(Number(issue.minimum), "znak", "", "i", "ów")}`;
    }
    default: {
      break;
    }
  }
};

z.config({ customError: customErrorMap });

export const feedbackFormSchema = z.object({
  email: z.email({ error: "Podany adres email nie jest poprawny." }),
  title: z.string().min(3),
  description: z.string().min(10),
});

export type FeedbackFormSchema = z.infer<typeof feedbackFormSchema>;
