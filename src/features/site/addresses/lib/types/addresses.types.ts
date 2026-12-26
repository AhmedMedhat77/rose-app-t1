import type { z } from "zod";

import type {
  addressPayloadSchema,
  createAddressSchema,
  updateAddressPayloadSchema,
} from "../schemas/addresses.schema";

export type TAddressFormMessages = {
  cityRequired: string;
  addressRequired: string;
  phoneRequired: string;
  phoneInvalid: string;
};

export type TAddressFormValues = z.infer<
  ReturnType<typeof createAddressSchema>
>;

export type TCreateAddressPayload = z.infer<typeof addressPayloadSchema>;

export type TUpdateAddressPayload = z.infer<typeof updateAddressPayloadSchema>;

export type TAddressActionResult =
  | {
      success: true;
      message: string;
    }
  | {
      success: false;
      message: string;
      code?: number;
    };
