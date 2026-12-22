"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useTranslations } from "next-intl";

import { useRouter } from "@/i18n/navigation";
import { TOAST_STATE } from "@/shared/lib/constants/toast-states.constant";
import { addToast } from "@/shared/ui/toast";

import { addProductAction } from "../lib/actions/product.action";
import { PRODUCTS_QUERY_KEY } from "../lib/constants/product.constant";
import type {
  TAddProductFormValues,
  TProductFieldErrorSetter,
  TProductFormFieldName,
} from "../lib/types/product-form.types";
import { ActionError, getErrorMessage } from "../lib/utils/action-error.util";

type TProductFieldMessageKey =
  | "product-title-required"
  | "product-description-required"
  | "price-invalid"
  | "product-discount-invalid"
  | "product-quantity-invalid"
  | "product-category-required"
  | "product-occasion-required"
  | "product-cover-required"
  | "product-gallery-required";

const SERVER_FIELD_NAMES: Record<string, TProductFormFieldName> = {
  title: "title",
  description: "description",
  price: "price",
  discount: "discount",
  discountValue: "discount",
  stock: "stock",
  categoryId: "categoryId",
  occasionId: "occasionId",
  occasionIds: "occasionId",
  cover: "cover",
  gallery: "gallery",
};

const PRODUCT_FIELD_MESSAGE_KEYS: Partial<
  Record<TProductFormFieldName, TProductFieldMessageKey>
> = {
  title: "product-title-required",
  description: "product-description-required",
  price: "price-invalid",
  discount: "product-discount-invalid",
  stock: "product-quantity-invalid",
  categoryId: "product-category-required",
  occasionId: "product-occasion-required",
  cover: "product-cover-required",
  gallery: "product-gallery-required",
};

function resolveServerFieldName(
  fieldPath: string,
): TProductFormFieldName | undefined {
  const rootField = fieldPath.split(".")[0];
  return SERVER_FIELD_NAMES[rootField];
}

function createProductFormData(values: TAddProductFormValues) {
  const formData = new FormData();
  formData.append("title", values.title);
  formData.append("description", values.description);
  formData.append("price", String(values.price));
  formData.append(
    "discount",
    values.discount === undefined ? "" : String(values.discount),
  );
  formData.append("discountType", values.discountType);
  formData.append("stock", String(values.stock));
  formData.append("categoryId", values.categoryId);
  formData.append("occasionId", values.occasionId);
  if (values.cover) formData.append("cover", values.cover);
  values.gallery.forEach((file) => formData.append("gallery", file));
  return formData;
}

interface TAddProductVariables {
  values: TAddProductFormValues;
  setFieldError: TProductFieldErrorSetter;
}

export function useAddProduct() {
  const t = useTranslations("Dashboard");
  const router = useRouter();
  const queryClient = useQueryClient();

  function applyServerFieldErrors(
    error: unknown,
    setFieldError: TProductFieldErrorSetter,
  ) {
    if (!(error instanceof ActionError)) return;

    for (const fieldPath of error.actionError.fieldPaths ?? []) {
      const fieldName = resolveServerFieldName(fieldPath);
      if (!fieldName) continue;

      const messageKey = PRODUCT_FIELD_MESSAGE_KEYS[fieldName];
      const message = messageKey ? t(messageKey) : t("validation-failed");
      setFieldError(fieldName, message);
    }
  }

  const { isPending, mutate } = useMutation({
    mutationFn: async ({ values }: TAddProductVariables) => {
      const result = await addProductAction(createProductFormData(values));
      if (!result.success) throw new ActionError(result.error);
      return result.product;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: PRODUCTS_QUERY_KEY });
      addToast(TOAST_STATE.Successful, t("product-added"));
      router.push("/dashboard/products");
    },
    onError: (error, { setFieldError }) => {
      applyServerFieldErrors(error, setFieldError);
      addToast(
        TOAST_STATE.Unsuccessful,
        getErrorMessage(error, t("product-failed"), (key) => t(key)),
      );
    },
  });

  function addProduct(
    values: TAddProductFormValues,
    setFieldError: TProductFieldErrorSetter,
  ) {
    mutate({ values, setFieldError });
  }

  return { isPending, addProduct };
}
