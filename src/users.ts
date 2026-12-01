export function createUser() {
  return {
    id: 1,
    name: "Alice",
    email: "alice@example.com",
    address: {
      city: "Paris",
      country: "France"
    },
    skills: ["JavaScript", "TypeScript"],
    avatar: null
  } as User;
}

type userRole = "admin" | "user" | "guest";

export type User = {
  id: number;
  name: string;
  email: string;
  role: userRole;
  address: {
    city: string | null;
    country: string | null;
  };
  skills: string[];
  avatar: string | null;
}


implement toequal and tomatchobject