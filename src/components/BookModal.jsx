import { useState, useEffect } from "react";

const BookModal = ({ isOpen, onClose, onSave, bookData }) => {
  const [form, setForm] = useState({
    title: "",
    author: "",
    isbn: "",
    genre: "",
    publicationYear: "",
    availability: "Available",
  });

  useEffect(() => {
  if (bookData) {
    setForm(bookData);
  } else {
    setForm({
      title: "",
      author: "",
      isbn: "",
      genre: "",
      publicationYear: "",
      availability: "Available",
    });
  }
}, [bookData, isOpen]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    onSave(form);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/70 flex justify-center items-center z-50">

      {/* MODAL BOX */}
      <div className="bg-gray-900 text-white p-6 rounded-xl w-96 shadow-2xl border border-gray-700">

        <h2 className="text-2xl font-bold mb-4 text-orange-400 text-center">
          {bookData ? "✏️ Edit Book" : "➕ Add Book"}
        </h2>

        {/* INPUTS */}
        <div className="space-y-3">

          <input
            name="title"
            placeholder="Title"
            value={form.title}
            onChange={handleChange}
            className="w-full p-2 rounded bg-black border border-gray-600 focus:border-orange-400 outline-none"
          />

          <input
            name="author"
            placeholder="Author"
            value={form.author}
            onChange={handleChange}
            className="w-full p-2 rounded bg-black border border-gray-600 focus:border-orange-400 outline-none"
          />

          <input
            name="isbn"
            placeholder="ISBN"
            value={form.isbn}
            onChange={handleChange}
            className="w-full p-2 rounded bg-black border border-gray-600 focus:border-orange-400 outline-none"
          />

          <input
            name="genre"
            placeholder="Genre"
            value={form.genre}
            onChange={handleChange}
            className="w-full p-2 rounded bg-black border border-gray-600 focus:border-orange-400 outline-none"
          />

          <input
            name="publicationYear"
            placeholder="Year"
            value={form.publicationYear}
            onChange={handleChange}
            className="w-full p-2 rounded bg-black border border-gray-600 focus:border-orange-400 outline-none"
          />

          <select
            name="availability"
            value={form.availability}
            onChange={handleChange}
            className="w-full p-2 rounded bg-black border border-gray-600 focus:border-orange-400 outline-none"
          >
            <option>Available</option>
            <option>Borrowed</option>
            <option>Reserved</option>
          </select>

        </div>

        {/* BUTTONS */}
        <div className="flex justify-end gap-3 mt-5">

          <button
            onClick={onClose}
            className="px-4 py-2 rounded bg-gray-700 hover:bg-gray-600 transition"
          >
            Cancel
          </button>

          <button
            onClick={handleSubmit}
            className="px-4 py-2 rounded bg-orange-500 hover:bg-orange-600 transition"
          >
            Save
          </button>

        </div>
      </div>
    </div>
  );
};

export default BookModal;