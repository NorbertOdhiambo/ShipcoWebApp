import { describe, expect, it } from "vitest";
import { canShowProtected, demoMode, safeDestination } from "./state";
import { mapAdministrator } from "../api/auth";

describe("authentication boundaries", () => {
  it("defaults demonstration mode off", () => { expect(demoMode).toBe(false); });
  it("hides protected content until explicitly resolved", () => {
    for (const status of ["initialising", "loading", "unauthenticated", "unavailable", "error"]) expect(canShowProtected(status)).toBe(false);
    expect(canShowProtected("authenticated")).toBe(true);
    expect(canShowProtected("demo")).toBe(true);
  });
  it("preserves internal admin destinations and rejects external redirects", () => {
    expect(safeDestination("/admin/profile?edit=1")).toBe("/admin/profile?edit=1");
    for (const value of ["//evil.test", "/administrator", "/admin/login", "/admin/\\evil", null]) expect(safeDestination(value)).toBe("/admin");
  });
  it("accepts custom roles and backend permissions, rejects suspended accounts", () => {
    const data = { id: 2, name: "Test Administrator", email: "test@example.test", status: "active" as const, roles: [{ id: "custom", name: "Custom", description: "", permissions: ["custom.view"] }], permissions: ["custom.view"] };
    expect(mapAdministrator(data).permissions).toEqual(["custom.view"]);
    expect(() => mapAdministrator({ ...data, status: "suspended" })).toThrow();
  });
});
