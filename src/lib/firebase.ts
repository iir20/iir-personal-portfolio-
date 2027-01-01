// This portfolio is a static GitHub Pages site.
// It intentionally has no Firebase, admin authentication, database or secret keys
// in the frontend. These exports remain only as harmless compatibility stubs for
// older components that may still exist in the repository history.

export enum OperationType {
  CREATE = "create",
  UPDATE = "update",
  DELETE = "delete",
  LIST = "list",
  GET = "get",
  WRITE = "write",
}

export const db = null;
export const auth = null;
export const storage = null;

export async function sha256(_value: string): Promise<string> {
  throw new Error("Client-side admin authentication is disabled on this static site.");
}

export function collection(..._args: unknown[]) {
  return null;
}

export function doc(..._args: unknown[]) {
  return null;
}

export async function getDoc(_ref: unknown) {
  return { exists: () => false, data: () => undefined };
}

export async function getDocs(_ref: unknown) {
  return { docs: [], empty: true, size: 0 };
}

export async function setDoc(..._args: unknown[]): Promise<void> {
  throw new Error("Writes are disabled on this static portfolio.");
}

export async function addDoc(..._args: unknown[]) {
  throw new Error("Writes are disabled on this static portfolio.");
}

export async function deleteDoc(..._args: unknown[]): Promise<void> {
  throw new Error("Writes are disabled on this static portfolio.");
}

export async function updateDoc(..._args: unknown[]): Promise<void> {
  throw new Error("Writes are disabled on this static portfolio.");
}

export function writeBatch(_db: unknown) {
  return {
    set: () => undefined,
    update: () => undefined,
    delete: () => undefined,
    commit: async () => {
      throw new Error("Writes are disabled on this static portfolio.");
    },
  };
}

export function query(..._args: unknown[]) {
  return null;
}

export function orderBy(..._args: unknown[]) {
  return null;
}

export async function clientSideAdminAuth(
  _password: string,
): Promise<{ success: boolean; error?: string }> {
  return {
    success: false,
    error: "Admin login is disabled. A static frontend cannot securely authenticate an admin.",
  };
}

export async function isSessionValid(): Promise<boolean> {
  return false;
}

export async function logoutAdmin(): Promise<void> {
  return undefined;
}

export function handleFirestoreError(
  error: unknown,
  _operationType: OperationType,
  _path: string | null,
): never {
  throw error instanceof Error ? error : new Error("Static portfolio data operation failed.");
}

export async function testFirestoreConnection(): Promise<boolean> {
  return false;
}
