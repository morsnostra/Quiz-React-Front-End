import database from "@/lib/database";
import Link from "next/link";

export default function BookDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const id = Number(params.id);
  
  const book = database.prepare("SELECT * FROM books WHERE id = ?").get(id);

  if (!book) {
    return (
      <main className="container mt-5">
        <h3>Book not found.</h3>
        <Link href="/books" className="btn btn-secondary mt-3">
          Back to Book List
        </Link>
      </main>
    );
  }

  return (
    <main className="container mt-5">
      <h2>Book Details</h2>

      <div className="mt-4 p-3 border rounded bg-light">
        <h4>{book.name}</h4>
        <p>
          <strong>ID:</strong> {book.id}
        </p>
      </div>

      <div className="d-flex gap-3 mt-4">
        <Link href="/books" className="btn btn-secondary">
          Back to Books
        </Link>

        <Link
          href={`/books/${book.id}/edit`}
          className="btn btn-primary"
        >
          Edit Book
        </Link>
      </div>
    </main>
  );
}
