import React, { useEffect, useState } from "react";
import "./App.css";

const API_URL = "http://localhost:8080/api/v1/resources";

export default function App() {
  const [resources, setResources] = useState([]);
  const [form, setForm] = useState({
    title: "",
    description: "",
    url: "",
    audience: "",
    categoryId: "",
  });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchResources();
  }, []);

  const fetchResources = async () => {
    const res = await fetch(API_URL);
    const data = await res.json();
    setResources(data);
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      ...form,
      category: { id: Number(form.categoryId) },
    };

    if (editingId) {
      await fetch(`${API_URL}/${editingId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
    } else {
      await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
    }

    resetForm();
    fetchResources();
  };

  const handleEdit = (resource) => {
    setEditingId(resource.id);
    setForm({
      title: resource.title,
      description: resource.description,
      url: resource.url,
      audience: resource.audience,
      categoryId: resource.category?.id || "",
    });
  };

  const handleDelete = async (id) => {
    await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    fetchResources();
  };

  const resetForm = () => {
    setEditingId(null);
    setForm({
      title: "",
      description: "",
      url: "",
      audience: "",
      categoryId: "",
    });
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold mb-6">Resources</h1>

      {/* Form */}
      <form
        onSubmit={handleSubmit}
        className="bg-white p-4 rounded-2xl shadow mb-6 grid gap-3"
      >
        <input
          name="title"
          placeholder="Title"
          value={form.title}
          onChange={handleChange}
          className="p-2 border rounded"
          required
        />
        <input
          name="description"
          placeholder="Description"
          value={form.description}
          onChange={handleChange}
          className="p-2 border rounded"
        />
        <input
          name="url"
          placeholder="URL"
          value={form.url}
          onChange={handleChange}
          className="p-2 border rounded"
        />
        <input
          name="audience"
          placeholder="Audience"
          value={form.audience}
          onChange={handleChange}
          className="p-2 border rounded"
        />
        <input
          name="categoryId"
          placeholder="Category ID"
          value={form.categoryId}
          onChange={handleChange}
          className="p-2 border rounded"
        />

        <div className="flex gap-2">
          <button className="bg-blue-600 text-white px-4 py-2 rounded">
            {editingId ? "Update" : "Create"}
          </button>
          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="bg-gray-400 text-white px-4 py-2 rounded"
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      {/* Resource List */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {resources.map((r) => (
          <div
            key={r.id}
            className="bg-white p-4 rounded-2xl shadow flex flex-col justify-between"
          >
            <div>
              <h2 className="text-xl font-semibold">{r.title}</h2>
              <p className="text-gray-600 text-sm mb-2">
                {r.description}
              </p>

              <a
                href={r.url}
                target="_blank"
                rel="noreferrer"
                className="text-blue-500 underline text-sm"
              >
                View Resource
              </a>

              <div className="mt-2 text-xs text-gray-500">
                <p>Audience: {r.audience}</p>
                <p>Category: {r.category?.name}</p>
                <p>Date: {r.create_at}</p>
              </div>
            </div>

            <div className="flex gap-2 mt-4">
              <button
                onClick={() => handleEdit(r)}
                className="bg-yellow-500 text-white px-3 py-1 rounded"
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(r.id)}
                className="bg-red-600 text-white px-3 py-1 rounded"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
