export type LocalStorageLike = Pick<Storage, "getItem" | "setItem">;
export type StorageProvider = () => LocalStorageLike;

export type LoadLocalDocumentResult =
  | { status: "loaded"; value: string }
  | { status: "empty" }
  | { status: "unavailable" };

export type SaveLocalDocumentResult =
  | { status: "saved" }
  | { status: "too-large" }
  | { status: "unavailable" };

function browserStorage(): LocalStorageLike {
  return window.localStorage;
}

/**
 * Read a locally saved document without allowing browser storage failures
 * (privacy settings, quota, or security exceptions) to break editor startup.
 */
export function loadLocalDocument(
  key: string,
  getStorage: StorageProvider = browserStorage,
): LoadLocalDocumentResult {
  try {
    const value = getStorage().getItem(key);
    return value === null ? { status: "empty" } : { status: "loaded", value };
  } catch {
    return { status: "unavailable" };
  }
}

/**
 * Save only bounded serialized content. The limit uses UTF-8 bytes to match
 * the import/validation boundary, not JavaScript's UTF-16 string length.
 * The caller owns serialization and debounce timing; this function owns the
 * storage boundary and error mapping.
 */
export function saveLocalDocument(
  key: string,
  value: string,
  maxBytes: number,
  getStorage: StorageProvider = browserStorage,
): SaveLocalDocumentResult {
  if (new TextEncoder().encode(value).byteLength > maxBytes) return { status: "too-large" };

  try {
    getStorage().setItem(key, value);
    return { status: "saved" };
  } catch {
    return { status: "unavailable" };
  }
}

/** Opt-in marker is deliberately separate from document data. Missing, unknown
 * or unavailable preference is off; legacy document bytes are not permission. */
export const LOCAL_AUTOSAVE_PREFERENCE = "design-platform:autosave-consent:v1";
export function localAutosaveEnabled(getStorage: StorageProvider = browserStorage): boolean {
  const result = loadLocalDocument(LOCAL_AUTOSAVE_PREFERENCE, getStorage);
  return result.status === "loaded" && result.value === "enabled";
}
export function setLocalAutosaveEnabled(enabled: boolean, getStorage: StorageProvider = browserStorage): boolean {
  return saveLocalDocument(LOCAL_AUTOSAVE_PREFERENCE, enabled ? "enabled" : "disabled", 16, getStorage).status === "saved";
}
export function removeLocalDocument(key: string, getStorage: () => Pick<Storage, "removeItem"> = () => window.localStorage): boolean {
  try { getStorage().removeItem(key); return true; } catch { return false; }
}
