const ADMIN_SESSION_KEY = "furniai-admin-session";

const DEMO_ADMIN = {
  email: "admin@furniai.com",
  password: "FurniAI@123",
};

export interface AdminUser {
  email: string;
  name: string;
}

export function loginAdmin(
  email: string,
  password: string
): boolean {
  if (
    email.toLowerCase() === DEMO_ADMIN.email &&
    password === DEMO_ADMIN.password
  ) {
    const admin: AdminUser = {
      email: DEMO_ADMIN.email,
      name: "FurniAI Admin",
    };

    localStorage.setItem(
      ADMIN_SESSION_KEY,
      JSON.stringify(admin)
    );

    return true;
  }

  return false;
}

export function getAdmin(): AdminUser | null {
  try {
    return JSON.parse(
      localStorage.getItem(ADMIN_SESSION_KEY) || "null"
    ) as AdminUser | null;
  } catch {
    return null;
  }
}

export function logoutAdmin(): void {
  localStorage.removeItem(ADMIN_SESSION_KEY);
}