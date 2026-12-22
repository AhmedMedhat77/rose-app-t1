/** Shape of `payload.user` returned by GET/PATCH /api/users/profile. */
export interface UserProfile {
  id: string;
  username: string;
  email: string;
  phone: string | null;
  firstName: string;
  lastName: string;
  gender: "MALE" | "FEMALE" | null;
  photo: string | null;
  emailVerified: boolean;
  phoneVerified: boolean;
  role: string;
  createdAt: string;
  updatedAt: string;
}

/** Body of PATCH /api/users/profile. `photo` is the temp path returned by POST /api/upload. */
export interface UpdateProfilePayload {
  firstName: string;
  lastName: string;
  phone: string;
  photo?: string;
}
