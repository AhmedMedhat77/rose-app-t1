import { useQuery } from "@tanstack/react-query";
import type { IProduct } from "@/shared/lib/types/product";

interface UseMostPopularProps {
  occasionId: string;
  initialOccasionId: string;
  initialProducts: IProduct[];
}

export default function useMostPopular({
  occasionId,
  initialOccasionId,
  initialProducts,
}: UseMostPopularProps) {
  return useQuery<IProduct[]>({
    queryKey: ["mostPopular", occasionId],

    queryFn: async () => {
      const response = await fetch(
        `/api/most-popular?occasionId=${occasionId}`,
      );

      if (!response.ok) {
        throw new Error("Failed to fetch most popular products");
      }

      return response.json();
    },

    initialData: occasionId === initialOccasionId ? initialProducts : undefined,

    staleTime: 5 * 60 * 1000,
  });
}
