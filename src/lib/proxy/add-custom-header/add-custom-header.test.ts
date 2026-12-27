import { NextResponse } from "next/server";
import { describe, expect, it } from "vitest";
import { addCustomHeader } from "./add-custom-header";

describe(addCustomHeader, () => {
  it("sets the x-request-id header on the response", () => {
    const response = NextResponse.next();
    addCustomHeader(response);
    const requestId = response.headers.get("x-request-id");
    // prettier-ignore
    const uuidPattern = /^[\da-f]{8}-[\da-f]{4}-[\da-f]{4}-[\da-f]{4}-[\da-f]{12}$/u;

    expect(requestId).toMatch(uuidPattern);
  });

  it("generates a different UUID on each call", () => {
    const response1 = NextResponse.next();
    const response2 = NextResponse.next();
    addCustomHeader(response1);
    addCustomHeader(response2);

    expect(response1.headers.get("x-request-id")).not.toBe(
      response2.headers.get("x-request-id")
    );
  });
});
