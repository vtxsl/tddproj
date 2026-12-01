import {describe, it, expect} from "vitest";
import { createUser } from "../src/users";

describe("users function", () => {
    it("should return a user with the right shape", () => {
        const newUser = createUser();
        expect(newUser).toMatchObject({
            name: "userOne",
            email: "alice@example.com",
        });
    });
