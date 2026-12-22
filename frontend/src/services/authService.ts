import type { LoginData, RegisterData, User } from "../types/auth";

const USERS_STORAGE_KEY = "music_app_users";
const CURRENT_USER_STORAGE_KEY = "music_app_current_user";

interface HashedStoredUser extends User {
  passwordSalt: string;
  passwordHash: string;
}

interface PlaintextStoredUser extends User {
  password: string;
}

type StoredUser = HashedStoredUser | PlaintextStoredUser;

function isRecord(value: unknown): value is Record<string, unknown> {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  return true;
}

function isUserProfile(value: unknown): value is User {
  if (!isRecord(value)) {
    return false;
  }

  return (
    typeof value.id === "string" &&
    typeof value.name === "string" &&
    typeof value.email === "string"
  );
}

function isStoredUser(value: unknown): value is StoredUser {
  if (!isUserProfile(value) || !isRecord(value)) {
    return false;
  }

  return (
    typeof value.password === "string" ||
    (typeof value.passwordSalt === "string" &&
      typeof value.passwordHash === "string")
  );
}

function hexToBytes(hex: string): ArrayBuffer {
  const bytes = new ArrayBuffer(hex.length / 2);
  const view = new DataView(bytes);
  for (let index = 0; index < hex.length; index += 2) {
    view.setUint8(index / 2, Number.parseInt(hex.slice(index, index + 2), 16));
  }
  return bytes;
}

async function hashPassword(
  password: string,
  saltHex?: string,
): Promise<{ passwordSalt: string; passwordHash: string }> {
  const passwordSalt =
    saltHex ??
    Array.from(crypto.getRandomValues(new Uint8Array(16)))
      .map((byte) => byte.toString(16).padStart(2, "0"))
      .join("");
  const keyMaterial = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(password),
    "PBKDF2",
    false,
    ["deriveBits"],
  );
  const hashBits = await crypto.subtle.deriveBits(
    {
      name: "PBKDF2",
      salt: hexToBytes(passwordSalt),
      iterations: 310_000,
      hash: "SHA-256",
    },
    keyMaterial,
    256,
  );

  const passwordHash = Array.from(new Uint8Array(hashBits))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");

  return { passwordSalt, passwordHash };
}

function readUsers(): StoredUser[] {
  const storedUsers = localStorage.getItem(USERS_STORAGE_KEY);
  if (storedUsers === null) {
    return [];
  }

  let parsedUsers: unknown;
  try {
    parsedUsers = JSON.parse(storedUsers);
  } catch {
    throw new Error("Saved account data could not be read. Please clear this app's local storage and try again.");
  }

  if (!Array.isArray(parsedUsers) || !parsedUsers.every(isStoredUser)) {
    throw new Error("Saved account data is invalid. Please clear this app's local storage and try again.");
  }

  return parsedUsers;
}

function toUser(storedUser: StoredUser): User {
  const { id, name, email } = storedUser;
  return { id, name, email };
}

export async function registerUser(registerData: RegisterData): Promise<User> {
  const users = readUsers();
  const email = registerData.email.trim().toLowerCase();

  if (users.some((user) => user.email.toLowerCase() === email)) {
    throw new Error("An account with this email already exists.");
  }

  const newUser: PlaintextStoredUser = {
    id: crypto.randomUUID(),
    name: registerData.name.trim(),
    email,
    password: registerData.password,
  };

  localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify([...users, newUser]));
  return toUser(newUser);
}

export async function loginUser(loginData: LoginData): Promise<User> {
  const email = loginData.email.trim().toLowerCase();
  const user = readUsers().find(
    (storedUser) => storedUser.email.toLowerCase() === email,
  );

  if (!user) {
    throw new Error("Invalid email or password.");
  }

  const isPasswordValid =
    "password" in user
      ? user.password === loginData.password
      : (await hashPassword(loginData.password, user.passwordSalt)).passwordHash ===
        user.passwordHash;

  if (!isPasswordValid) {
    throw new Error("Invalid email or password.");
  }

  const currentUser = toUser(user);
  localStorage.setItem(CURRENT_USER_STORAGE_KEY, JSON.stringify(currentUser));
  console.log("User logged in:", currentUser);
  return currentUser;
  
}

export function logoutUser(): void {
  localStorage.removeItem(CURRENT_USER_STORAGE_KEY);
}

export function getCurrentUser(): User | null {
  const storedUser = localStorage.getItem(CURRENT_USER_STORAGE_KEY);
  if (storedUser === null) {
    return null;
  }

  try {
    const parsedUser: unknown = JSON.parse(storedUser);
    if (
      typeof parsedUser !== "object" ||
      parsedUser === null ||
      typeof (parsedUser as Record<string, unknown>).id !== "string" ||
      typeof (parsedUser as Record<string, unknown>).name !== "string" ||
      typeof (parsedUser as Record<string, unknown>).email !== "string"
    ) {
      return null;
    }

    const candidate = parsedUser as User;
    const user: User = {
      id: candidate.id,
      name: candidate.name,
      email: candidate.email,
    };

    // Rewrite older current-user records to remove any accidentally stored password.
    localStorage.setItem(CURRENT_USER_STORAGE_KEY, JSON.stringify(user));
    return user;
  } catch {
    return null;
  }
}
