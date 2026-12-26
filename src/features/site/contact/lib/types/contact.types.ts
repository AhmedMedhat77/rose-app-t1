import type { z } from "zod";

import type { createContactSchema } from "../schemas/contact.schema";

export type TContactFormValues = z.infer<
  ReturnType<typeof createContactSchema>
>;
