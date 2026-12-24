"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useTranslations } from "next-intl";

import { useRouter } from "@/i18n/navigation";
import { TOAST_STATE } from "@/shared/lib/constants/toast-states.constant";
import { addToast } from "@/shared/ui/toast";

import { addProductAction } from "../lib/actions/product.action";
import { ActionError, getErrorMessage } from "../lib/utils/action-error.util";
import type { TProductFormValues } from "../lib/types/product.types";

function createProductFormData(values: TProductFormValues) {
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

export function useAddProduct() {
  const t = useTranslations("Dashboard");
  const router = useRouter();
  const queryClient = useQueryClient();

  const { isPending, mutate } = useMutation({
    mutationFn: async (values: TProductFormValues) => {
      const result = await addProductAction(createProductFormData(values));
      if (!result.success) throw new ActionError(result.error);
      return result.product;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
      addToast(TOAST_STATE.Successful, t("product-added"));
      router.push("/dashboard/products");
    },
    onError: (error) => {
      addToast(
        TOAST_STATE.Unsuccessful,
        getErrorMessage(error, t("product-failed"), (key) => t(key)),
      );
    },
  });

  return { isPending, addProduct: mutate };
}
