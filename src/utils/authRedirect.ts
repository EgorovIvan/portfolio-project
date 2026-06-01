const PENDING_AUTH_PATH_KEY = "pendingAuthPath";

export const setPendingAuthPath = (path: string) => {
  try {
    sessionStorage.setItem(PENDING_AUTH_PATH_KEY, path);
  } catch {
    // ignore
  }
};

export const getPendingAuthPath = (): string | null => {
  try {
    return sessionStorage.getItem(PENDING_AUTH_PATH_KEY);
  } catch {
    return null;
  }
};

export const consumePendingAuthPath = (): string | null => {
  try {
    const path = sessionStorage.getItem(PENDING_AUTH_PATH_KEY);
    if (path) {
      sessionStorage.removeItem(PENDING_AUTH_PATH_KEY);
    }
    return path;
  } catch {
    return null;
  }
};

