'use client';

import { useState } from "react";

export default function CreatePageForm() {
  const [slug, setSlug] = useState("");
  const [components, setComponents] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const response = await fetch("/api/pages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          slug,
          components: components.split(",").map(c => c.trim()),
        }),
      });

      const data = await response.json();
      setMessage(data.message || data.error);
    } catch (err) {
      console.error("Error:", err);
      setMessage("Something went wrong.");
    }
  };

  return (
    <div className="p-4 max-w-md mx-auto">
      <h2 className="text-xl font-bold mb-4">Create New Page</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Page Slug (e.g. about)"
          value={slug}
          onChange={(e) => setSlug(e.target.value)}
          className="border rounded w-full px-2 py-1 mb-3"
        />
        <input
          type="text"
          placeholder="Component names (comma-separated)"
          value={components}
          onChange={(e) => setComponents(e.target.value)}
          className="border rounded w-full px-2 py-1 mb-3"
        />
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Create Page
        </button>
      </form>
      {message && <p className="mt-4 text-sm">{message}</p>}
    </div>
  );
}
