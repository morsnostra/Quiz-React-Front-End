"use server";

import database from "@/lib/database";
import { revalidatePath } from "next/cache";

export async function createBook(name: string) {
    const stmt = database.prepare("INSERT INTO books (name) VALUES (?)");
    stmt.run(name);
    revalidatePath("/books");
}

export async function updateBook(id: number, name: string) {
    const stmt = database.prepare("UPDATE books SET name=? WHERE id=?");
    stmt.run(name, id);
    revalidatePath("/books");
}

export async function deleteBook(id: number) {
    const stmt = database.prepare("DELETE FROM books WHERE id=?");
    stmt.run(id);
    revalidatePath("/books");
}