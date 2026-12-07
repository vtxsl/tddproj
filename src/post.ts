export type Book = {
  title: string;
  author: string;
  year: number;
  pages: number;
};

export function getBookByAuthor(inputBooks: Book[], authorName: string): Book[] {
  return inputBooks.filter((book) => book.author === authorName);
}
