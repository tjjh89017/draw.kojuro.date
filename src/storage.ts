import type { ExcalidrawInitialDataState } from "@excalidraw/excalidraw/types";

const STORAGE_KEY = "draw.kojuro.date:scene";

export function loadScene(): ExcalidrawInitialDataState | null {
  let raw: string | null;
  try {
    raw = localStorage.getItem(STORAGE_KEY);
  } catch (error) {
    console.warn("Cannot read localStorage", error);
    return null;
  }
  if (!raw) return null;

  try {
    const data: unknown = JSON.parse(raw);
    if (
      typeof data !== "object" ||
      data === null ||
      !Array.isArray((data as { elements?: unknown }).elements)
    ) {
      throw new Error("Unexpected scene shape");
    }
    const { elements, appState, files } = data as ExcalidrawInitialDataState;
    return { elements, appState, files };
  } catch (error) {
    console.warn("Ignoring corrupt saved scene", error);
    return null;
  }
}

export function saveScene(json: string): void {
  try {
    localStorage.setItem(STORAGE_KEY, json);
  } catch (error) {
    // QuotaExceededError or storage disabled; keep the app running.
    console.warn("Cannot save scene to localStorage", error);
  }
}
