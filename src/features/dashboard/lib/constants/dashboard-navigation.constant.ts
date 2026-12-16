import {
  Box,
  CalendarHeart,
  ClipboardList,
  LayoutDashboard,
} from "lucide-react";

export const DASHBOARD_PATH = "/dashboard";
export const DASHBOARD_ACCOUNT_PATH = `${DASHBOARD_PATH}/account`;
export const DASHBOARD_CHANGE_PASSWORD_PATH = `${DASHBOARD_ACCOUNT_PATH}/change-password`;

export const DASHBOARD_SECTIONS = [
  { slug: "overview", icon: LayoutDashboard },
  { slug: "categories", icon: ClipboardList },
  { slug: "occasions", icon: CalendarHeart },
  { slug: "products", icon: Box },
] as const;
