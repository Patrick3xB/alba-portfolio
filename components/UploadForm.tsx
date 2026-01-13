"use client";
import { useState } from "react";

export default function UploadForm() {
  const [files, setFiles] = useState<FileList | null>(null);
  const [category, setCategory] = useState(1);

  async function upload(e: any) {
    e.preventDefault();
    if (!files) return;

    const form = new FormData();
    for (let f of Array.from(files)) form.append("files", f);
    form.append("category", String(category));

    await fetch("/api/upload", {
      method: "POST",
      body: form,
    });

    alert("Uploaded!");
    window.location.reload();
  }

  return (
    <form onSubmit={upload} className="space-y-4">
      <input multiple type="file" onChange={(e) => setFiles(e.target.files)} />

      <select
        className="border p-2"
        value={category}
        onChange={(e) => setCategory(Number(e.target.value))}
      >
        <option value="1">Fashion</option>
        <option value="2">Beauty</option>
        <option value="3">Brand</option>
        <option value="4">Portrait</option>
      </select>

      <button className="bg-black text-white px-4 py-2 rounded">
        Upload
      </button>
    </form>
  );
}
