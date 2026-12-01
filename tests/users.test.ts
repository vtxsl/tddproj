import { describe, expect, it } from "vitest";
import { createUser } from "../src/users";
import { ERROR_MESSAGES } from "../src/assets/error-msg";

describe("users function", () => {
  it("should return a user with the right shape", () => {
    const newUser = createUser({
      avatar: "somePic.jpeg",
      email: "email@example.com",
      name: "userOne",
    });

    expect(newUser).toMatchObject({
      avatar: "somePic.jpeg",
      email: "email@example.com",
      name: "userOne",
    });
    expect(newUser.email).toBeDefined();
    expect(newUser.email).toEqual("email@example.com");
  });

  it("should throw an error when email is undefined", () => {
    const newUser = {
      avatar: "somePic.jpeg",
      email: undefined,
      name: "userOne",
    };

    expect(() => createUser(newUser)).toThrow(ERROR_MESSAGES.emailError);
  });

  it("should throw an error when email is null", () => {
    const newUser = {
      avatar: "somePic.jpeg",
      email: null,
      name: "userOne",
    };

    expect(newUser.email).toBeNull();
    expect(() => createUser(newUser)).toThrow(ERROR_MESSAGES.emailError);
  });
});
