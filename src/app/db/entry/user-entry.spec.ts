import { UserEntry } from "./user-entry";

describe("UserEntry", () => {
  it("should create an instance", () => {
    expect(new UserEntry("", "", 0, 0)).toBeTruthy();
  });
});
