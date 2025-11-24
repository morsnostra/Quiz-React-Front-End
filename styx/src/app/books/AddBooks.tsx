"use client";

import { useState } from "react";
import { createBook } from "../actions";

export default function AddBooks() {
  const [name, setName] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) return;

    await createBook(name);
    setName("");
  }

  return (
    <form onSubmit={handleSubmit} className="d-flex gap-3">
      <input
        className="form-control"
        placeholder="Book Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <button className="btn btn-success">Add</button>
    </form>
  );
}
