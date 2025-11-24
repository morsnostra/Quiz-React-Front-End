import database from "@/lib/database";
import Link from "next/link";
import AddBooks from "./AddBooks";

export default function BooksPage() {
    const books = database.prepare("SELECT * FROM books").all();

    return (
        <main className="container mt-5">
            <h2 className="mb-4">Book List</h2>

            <AddBooks />
            
            <ul className="list-group mt-4">
                {books.map((book: any) => (
                <li
                    key={book.id}
                    className="list-group-item d-flex justify-content-between align-items-center"
                >
                    {book.name}

                    <div className="d-flex gap-2">
                    <Link
                        href={`/books/${book.id}`}
                        className="btn btn-sm btn-secondary"
                    >
                        View
                    </Link>

                    <Link
                        href={`/books/${book.id}/edit`}
                        className="btn btn-sm btn-primary"
                    >
                        Edit
                    </Link>
                    </div>
                </li>
                ))}
            </ul>
        </main>
    )
}