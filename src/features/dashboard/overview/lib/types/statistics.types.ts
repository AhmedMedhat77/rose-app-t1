export interface IAdminStatisticsParams {
  revenuePeriod?: "monthly" | "week";
  lowStockThreshold?: number;
  topProductsLimit?: number;
  lowStockLimit?: number;
}

export interface ITopSellingProduct {
  productId: string;
  title: string;
  unitPrice: number;
  totalSales: number;
}

export interface ILowStockProduct {
  id: string;
  title: string;
  stock: number;
}

export interface IAdminStatistics {
  summary: {
    totalProducts: number;
    totalOrders: number;
    totalCategories: number;
    totalRevenue: number;
    currency: string;
  };

  categories: {
    id: string;
    title: string;
    productCount: number;
  }[];

  orderStatus: {
    completed: {
      count: number;
      percent: number;
    };
    inProgress: {
      count: number;
      percent: number;
    };
    canceled: {
      count: number;
      percent: number;
    };
    totalOrders: number;
  };

  revenue: {
    period: "monthly" | "week";
    points: {
      period: string;
      label: string;
      revenue: number;
    }[];
  };

  topSellingProducts: ITopSellingProduct[];
  lowStockProducts: ILowStockProduct[];
}
