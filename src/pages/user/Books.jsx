import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

  const user = JSON.parse(localStorage.getItem("user"));

const Books = () => {
  const navigate = useNavigate();

  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState("");
  const [genre, setGenre] = useState("");
  const [comment, setComment] = useState("");
  const [rating, setRating] = useState(5);

  const token = localStorage.getItem("token");


  // FETCH BOOKS
  const fetchBooks = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/books");
      setBooks(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  // FILTER
  const filteredBooks = books.filter((book) =>
    (book.title.toLowerCase().includes(search.toLowerCase()) ||
      book.author.toLowerCase().includes(search.toLowerCase()) ||
      book.isbn.includes(search)) &&
    (genre ? book.genre === genre : true)
  );

  // BORROW
  const handleBorrow = async (id) => {
    try {
      await axios.post(
        `http://localhost:5000/api/books/borrow/${id}`,
        { userEmail: user?.email },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      fetchBooks();
    } catch (err) {
      alert("Error borrowing book");
    }
  };

  // RESERVE
  const handleReserve = async (id) => {
  try {
    const token = localStorage.getItem("token");
    const user = JSON.parse(localStorage.getItem("user")); 

    if (!user) {
      alert("User not found. Please login again.");
      return;
    }

    await axios.post(
      `http://localhost:5000/api/books/reserve/${id}`,
      {
        userEmail: user.email,
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    alert("Book Reserved!");
    fetchBooks();
  } catch (err) {
    console.log(err.response?.data); 
    alert("Error reserving book");
  }
};
  // RETURN
  const handleReturn = async (id) => {
    try {
      await axios.post(
        `http://localhost:5000/api/books/return/${id}`,
        { userEmail: user?.email }, 
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      fetchBooks();
    } catch (error) {
      console.log(error.response?.data);
      alert("Error returning book");
    }
  };

  // REVIEW
  const handleReview = async (bookId) => {
    try {
      await axios.post(
        "http://localhost:5000/api/reviews",
        { bookId, rating, comment },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert("Review added!");
    } catch (err) {
      alert("Error adding review");
    }
  };

  return (
    <div className="min-h-screen bg-black text-white p-6">

      {/* HEADER */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-orange-400">
          📚 Browse Books
        </h1>

        <button
          onClick={() => navigate("/user-dashboard")}
          className="bg-orange-500 px-4 py-2 rounded hover:bg-orange-600"
        >
          ⬅ Back
        </button>
      </div>

      {/* SEARCH + FILTER */}
      <div className="flex gap-4 mb-6">
        <input
          type="text"
          placeholder="Search books..."
          className="bg-gray-900 border border-gray-700 p-2 rounded w-full"
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          className="bg-gray-900 border border-gray-700 p-2 rounded"
          onChange={(e) => setGenre(e.target.value)}
        >
          <option value="">All</option>
          <option>Novel</option>
          <option>Comedy</option>
          <option>Fantasy</option>
        </select>
      </div>

      {/* BOOK LIST */}
      <div className="space-y-4">
        {filteredBooks.map((book) => (
          <div
            key={book._id}
            className="bg-gray-900 p-4 rounded-xl border border-gray-700"
          >
            <h2 className="text-xl font-semibold text-orange-300">
              {book.title}
            </h2>

            <p className="text-gray-400">{book.author}</p>
            <p className="text-gray-500">{book.genre}</p>

            {/* ACTION BUTTON */}
            {book.availability === "Available" ? (
              <button
                onClick={() => handleBorrow(book._id)}
                className="bg-green-500 px-3 py-1 mt-2 rounded"
              >
                Borrow
              </button>
            ) : book.availability === "Borrowed" ? (
              <button
                onClick={() => handleReturn(book._id)}
                className="bg-red-500 px-3 py-1 mt-2 rounded"
              >
                Return
              </button>
            ) : (
              <button
                onClick={() => handleReserve(book._id)}
                className="bg-yellow-500 px-3 py-1 mt-2 rounded"
              >
                Reserve
              </button>
            )}

            {/* REVIEW */}
            <textarea
              placeholder="Write review..."
              onChange={(e) => setComment(e.target.value)}
              className="bg-black border border-gray-700 p-2 mt-3 w-full rounded"
            />

            <div className="flex gap-2 mt-2">
              <select
                onChange={(e) => setRating(e.target.value)}
                className="bg-gray-800 p-1 rounded"
              >
                <option value="5">5 ⭐</option>
                <option value="4">4 ⭐</option>
                <option value="3">3 ⭐</option>
                <option value="2">2 ⭐</option>
                <option value="1">1 ⭐</option>
              </select>

              <button
                onClick={() => handleReview(book._id)}
                className="bg-blue-500 px-3 py-1 rounded"
              >
                Submit
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Books;