import database from "@/lib/database";
import { updateBook, deleteBook } from "../../actions";

export default function EditBookPage({
  params,
}: {
  params: { id: string };
}) {
  const id = Number(params.id);
  const book = database
    .prepare("SELECT * FROM books WHERE id=?")
    .get(id);

  if (!book) return <p>Book not found.</p>;

  async function update(formData: FormData) {
    "use server";
    const name = formData.get("name") as string;
    await updateBook(id, name);
  }

  async function remove() {
    "use server";
    await deleteBook(id);
  }

  return (
    <main className="container mt-5">
      <h2>Edit Book</h2>

      <form action={update} className="mt-4">
        <input
          name="name"
          defaultValue={book.name}
          className="form-control mb-3"
        />
        <button className="btn btn-primary me-3">Save</button>
      </form>

      <form action={remove}>
        <button className="btn btn-danger mt-3">Delete</button>
      </form>
    </main>
  );
}
