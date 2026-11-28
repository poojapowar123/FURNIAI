
export interface DemoUser {
  name: string;
  email: string;
  password: string;
}

const USERS_KEY = "furniai-demo-users";
const SESSION_KEY = "furniai-demo-session";

function getUsers(): DemoUser[] {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
  } catch {
    return [];
  }
}

export function registerUser(user: DemoUser): void {
  const users = getUsers();

  const alreadyExists = users.some(
    (item) => item.email.toLowerCase() === user.email.toLowerCase()
  );

  if (alreadyExists) {
    throw new Error("An account with this email already exists.");
  }

  // Demo only. Never store plain-text passwords in production.
  users.push(user);
  localStorage.setItem(USERS_KEY, JSON.stringify(users));

  localStorage.setItem(
    SESSION_KEY,
    JSON.stringify({ name: user.name, email: user.email })
  );
}

export function loginUser(email: string, password: string): void {
  const user = getUsers().find(
    (item) =>
      item.email.toLowerCase() === email.toLowerCase() &&
      item.password === password
  );

  if (!user) {
    throw new Error("Incorrect email or password.");
  }

  localStorage.setItem(
    SESSION_KEY,
    JSON.stringify({ name: user.name, email: user.email })
  );
}

export function logoutUser(): void {
  localStorage.removeItem(SESSION_KEY);
}

export function getCurrentUser(): { name: string; email: string } | null {
  try {
    return JSON.parse(localStorage.getItem(SESSION_KEY) || "null");
  } catch {
    return null;
  }
}

export function updateCurrentUser(name: string, email: string): void {
  const currentUser = getCurrentUser();

  if (!currentUser) {
    throw new Error("Please log in first.");
  }

  const users = getUsers();

  const emailExists = users.some(
    (user) =>
      user.email.toLowerCase() === email.toLowerCase() &&
      user.email.toLowerCase() !== currentUser.email.toLowerCase()
  );

  if (emailExists) {
    throw new Error("This email is already registered.");
  }

  const updatedUsers = users.map((user) =>
    user.email.toLowerCase() === currentUser.email.toLowerCase()
      ? { ...user, name, email }
      : user
  );

  localStorage.setItem(USERS_KEY, JSON.stringify(updatedUsers));

  localStorage.setItem(
    SESSION_KEY,
    JSON.stringify({ name, email })
  );
}

// Customer Management
const CUSTOMERS_UPDATED_EVENT = "furniai-customers-updated";

export interface DemoCustomer {
  name: string;
  email: string;
}

export function getDemoCustomers(): DemoCustomer[] {
  try {
    const savedUsers = localStorage.getItem("furniai-demo-users");

    if (!savedUsers) return [];

    const users = JSON.parse(savedUsers) as DemoUser[];

    // Never expose passwords to the admin customer interface.
    return users.map(({ name, email }) => ({
      name,
      email,
    }));
  } catch {
    return [];
  }
}

export function subscribeToCustomers(callback: () => void) {
  window.addEventListener(CUSTOMERS_UPDATED_EVENT, callback);
  window.addEventListener("storage", callback);

  return () => {
    window.removeEventListener(CUSTOMERS_UPDATED_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

export function notifyCustomersUpdated() {
  window.dispatchEvent(new Event(CUSTOMERS_UPDATED_EVENT));
}
