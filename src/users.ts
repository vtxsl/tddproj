import { ERROR_MESSAGES } from "./assets/error-msg.js";

export type User = {
  name: string;
  email: string;
  avatar: string;
};

type CreateUserInput = Omit<User, "email"> & {
  email?: string | null;
};

const checkEmail = (inputEmail: unknown): inputEmail is string =>
  typeof inputEmail === "string";

export function createUser(input: CreateUserInput): User {
  if (!checkEmail(input.email)) {
    throw new Error(ERROR_MESSAGES.emailError);
  }

  return {
    avatar: input.avatar,
    email: input.email,
    name: input.name
  };
}


const user1 = createUser({
  avatar: "somePic.jpeg",
  email: "user1@example.com",
  name: "User 1"
});

const user2 = { ...user1 };

console.log (user1 === user2); 
