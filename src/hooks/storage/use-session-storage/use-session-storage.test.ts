import { act, renderHook } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { useSessionStorage } from "./use-session-storage";

function createMockStorage() {
  const store = new Map<string, string>();

  return {
    getItem: vi.fn<(key: string) => string | null>(
      (key: string) => store.get(key) ?? null
    ),
    setItem: vi.fn<(key: string, value: string) => void>(
      (key: string, value: string) => {
        store.set(key, value);
      }
    ),
    removeItem: vi.fn<(key: string) => void>((key: string) => {
      store.delete(key);
    }),
  };
}

let keySequence = 0;

// Sequence number to avoid key collisions between tests.
function uniqueKey() {
  keySequence += 1;

  return `test-key-${keySequence}`;
}

describe(useSessionStorage, () => {
  let sessionMock: ReturnType<typeof createMockStorage>;
  let localMock: ReturnType<typeof createMockStorage>;

  beforeEach(() => {
    sessionMock = createMockStorage();
    localMock = createMockStorage();
    vi.stubGlobal("sessionStorage", sessionMock);
    vi.stubGlobal("localStorage", localMock);
  });

  it("setValue writes to sessionStorage without touching localStorage", () => {
    const key = uniqueKey();
    const { result } = renderHook(() => useSessionStorage(key));

    act(() => {
      result.current[1]("stored");
    });

    expect(result.current[0]).toBe("stored");
    expect(sessionMock.setItem).toHaveBeenCalledWith(key, "stored");
    expect(localMock.setItem).not.toHaveBeenCalled();
  });

  it("reads an existing value from sessionStorage", () => {
    const key = uniqueKey();
    sessionMock.setItem(key, "stored");
    const { result } = renderHook(() => useSessionStorage(key));

    expect(result.current[0]).toBe("stored");
  });

  it("removeValue removes only from sessionStorage", () => {
    const key = uniqueKey();
    const { result } = renderHook(() => useSessionStorage(key));

    act(() => {
      result.current[1]("stored");
    });
    act(() => {
      result.current[2]();
    });

    expect(result.current[0]).toBeNull();
    expect(sessionMock.removeItem).toHaveBeenCalledWith(key);
    expect(localMock.removeItem).not.toHaveBeenCalled();
  });
});
