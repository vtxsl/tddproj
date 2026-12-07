import { describe, expect, it } from "vitest";
import { getBookByAuthor, type Book } from "../src/post.js";

describe("books function", () => {
  const inputBooks: Book[] = [
    {
      title: "1984",
      author: "George Orwell",
      year: 1949,
      pages: 328,
    },
    {
      title: "Animal Farm",
      author: "George Orwell",
      year: 1945,
      pages: 112,
    },
    {
      title: "Dune",
      author: "Frank Herbert",
      year: 1965,
      pages: 412,
    },
  ];

  it("should return books by the requested author with the right shape", () => {
    const result = getBookByAuthor(inputBooks, "George Orwell");

    expect(result).toContainEqual(inputBooks[0]);
    expect(result[0]).toMatchObject({
      title: "1984",
      author: "George Orwell",
      year: 1949,
    });
    expect(result[0]).toHaveProperty("author", "George Orwell");
    expect(result[0].year).toBeDefined();
    expect(result[0].pages).toBeGreaterThan(0);
  });

  it("should return an empty array when the author has no books", () => {
    expect(getBookByAuthor(inputBooks, "Taylor")).toHaveLength(0);
  });
});
