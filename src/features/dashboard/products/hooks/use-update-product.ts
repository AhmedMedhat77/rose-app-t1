"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useTranslations } from "next-intl";

import { useRouter } from "@/i18n/navigation";
import { TOAST_STATE } from "@/shared/lib/constants/toast-states.constant";
import { addToast } from "@/shared/ui/toast";

import { updateProductAction } from "../lib/actions/update-product.action";
import { PRODUCTS_QUERY_KEY } from "../lib/constants/product.constant";
import type { TEditProductSubmitValues } from "../lib/types/product.types";
import { ActionError, getErrorMessage } from "../lib/utils/action-error.util";

function createFormData(values: TEditProductSubmitValues) {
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
  values.keptGalleryUrls.forEach((url) => formData.append("keptGallery", url));
  return formData;
}

export function useUpdateProduct(id: string) {
  const t = useTranslations("Dashboard");
  const router = useRouter();
  const queryClient = useQueryClient();

  const { isPending, mutate } = useMutation({
    mutationFn: async (values: TEditProductSubmitValues) => {
      const result = await updateProductAction(id, createFormData(values));
      if (!result.success) throw new ActionError(result.error);
      return result.product;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: PRODUCTS_QUERY_KEY });
      queryClient.invalidateQueries({ queryKey: [...PRODUCTS_QUERY_KEY, id] });
      addToast(TOAST_STATE.Successful, t("product-updated"));
      router.push("/dashboard/products");
    },
    onError: (error) => {
      addToast(
        TOAST_STATE.Unsuccessful,
        getErrorMessage(error, t("product-update-failed"), (key) => t(key)),
      );
    },
  });

  return { isPending, updateProduct: mutate };
}
