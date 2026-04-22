import { useEffect, useState } from "react";
import BookModal from "../../components/BookModal";
import BackButton from "../../components/BackButton";
import axios from "axios";

const ManageBooks = () => {
  const [books, setBooks] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedBook, setSelectedBook] = useState(null);

  const API = "http://localhost:5000/api/books";
  const token = localStorage.getItem("token"); 

  // Fetch Books
  const fetchBooks = async () => {
    const res = await axios.get(API);
    setBooks(res.data);
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  // Add or Update
  const handleSave = async (data) => {
    if (selectedBook) {
      await axios.put(`${API}/${selectedBook._id}`, data, {
        headers: { Authorization: `Bearer ${token}` },
      });
    } else {
      await axios.post(API, data, {
        headers: { Authorization: `Bearer ${token}` },
      });
    }
    fetchBooks();
  };

  // Delete
  const handleDelete = async (id) => {
    if (window.confirm("Are you sure?")) {
      await axios.delete(`${API}/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchBooks();
    }
  };

  return (
    <div className="min-h-screen bg-black text-white p-6">

      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-orange-400">
          📚 Book Management
        </h1>
        <BackButton />
      </div>

      <button
        onClick={() => {
          setSelectedBook(null);
          setModalOpen(true);
        }}
        className="bg-orange-500 px-5 py-2 rounded-lg hover:bg-orange-600 transition mb-6"
      >
        ➕ Add Book
      </button>

      <div className="bg-gray-900 rounded-xl overflow-hidden">
        <table className="w-full text-center">

          <thead className="bg-gray-800 text-orange-300">
            <tr>
              <th className="p-3">Title</th>
              <th className="p-3">Author</th>
              <th className="p-3">ISBN</th>
              <th className="p-3">Genre</th>
              <th className="p-3">Year</th>
              <th className="p-3">Status</th>
              <th className="p-3">Actions</th>
            </tr>
          </thead>

          <tbody>
            {books.map((book) => (
              <tr key={book._id} className="border-t border-gray-700">

                <td className="p-3">{book.title}</td>
                <td className="p-3">{book.author}</td>
                <td className="p-3">{book.isbn}</td>
                <td className="p-3">{book.genre}</td>
                <td className="p-3">{book.publicationYear}</td>

                <td className="p-3">
                  <span className={`px-3 py-1 rounded-full text-sm ${
                    book.availability === "Available"
                      ? "bg-green-500/20 text-green-400"
                      : "bg-red-500/20 text-red-400"
                  }`}>
                    {book.availability}
                  </span>
                </td>

                <td className="p-3 space-x-2">
                  <button
                    onClick={() => {
                      setSelectedBook(book);
                      setModalOpen(true);
                    }}
                    className="bg-yellow-400 text-black px-3 py-1 rounded"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => handleDelete(book._id)}
                    className="bg-red-500 px-3 py-1 rounded"
                  >
                    Delete
                  </button>
                </td>

              </tr>
            ))}
          </tbody>

        </table>
      </div>

      <BookModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSave={handleSave}
        bookData={selectedBook}
      />
    </div>
  );
};

export default ManageBooks; 