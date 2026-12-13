import { cache, Suspense } from "react";

import { getSessionToken } from "@/shared/lib/utils/session-token.util";
import { ApiError } from "@/shared/lib/apis/fetch.api";
import { getProfile } from "@/shared/lib/apis/profile.api";

import { DashboardUserMenuSkeleton } from "../skeletons/dashboard-user-menu.skeleton";
import {
  DashboardUserMenuClient,
  type DashboardUserMenuVariant,
} from "./dashboard-user-menu-client";

interface DashboardUserMenuProps {
  variant: DashboardUserMenuVariant;
}

const getDashboardUser = cache(async () => {
  const session = await getSessionToken();
  if (!session?.user?.id || !session.accessToken) return null;

  let user;
  try {
    user = (await getProfile(session.accessToken)) ?? session.user;
  } catch (error) {
    if (error instanceof ApiError && error.code === 401) return null;
    user = session.user;
  }

  const { firstName, lastName, email, photo } = user;
  return { firstName, lastName, email, photo: photo ?? null };
});

async function DashboardUserMenuContent({ variant }: DashboardUserMenuProps) {
  const user = await getDashboardUser();

  return <DashboardUserMenuClient variant={variant} user={user} />;
}

export function DashboardUserMenu({ variant }: DashboardUserMenuProps) {
  return (
    <Suspense fallback={<DashboardUserMenuSkeleton variant={variant} />}>
      <DashboardUserMenuContent variant={variant} />
    </Suspense>
  );
}
