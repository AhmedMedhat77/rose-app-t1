import { cache, Suspense } from "react";

import { getServerSession } from "next-auth";

import { authOptions } from "@/auth";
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
  const session = await getServerSession(authOptions);
  if (!session?.user?.id || !session.accessToken) return null;

  const user = await getProfile(session.user.id, session.accessToken).catch(
    (error: unknown) =>
      error instanceof ApiError && error.code === 401 ? null : session.user,
  );
  if (!user) return null;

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
