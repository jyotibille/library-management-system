import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";

import {
  BookOpen,
  LogOut,
  Plus,
  Search,
  Trash2,
  RefreshCcw,
  Pencil,
  X,
  ShieldCheck,
} from "lucide-react";

export default function Books() {
  const [books, setBooks] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  const [loading, setLoading] = useState(false);

  const [showModal, setShowModal] = useState(false);

  const [editingBook, setEditingBook] = useState<any>(null);

  const [formData, setFormData] = useState({
    title: "",
    author: "",
    publishedYear: "",
  });

  const role = localStorage.getItem("role");
  

  // PAGINATION
  const [currentPage, setCurrentPage] = useState(1);
  const booksPerPage = 6;

  // Axios Instance
  const api = axios.create({
    baseURL: "http://localhost:5000",
  });

  // Attach JWT
  api.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  });

  // Fetch Books
  const fetchBooks = async () => {
    try {
      setLoading(true);

      const res = await api.get("/books");

      setBooks(res.data);
    } catch (err: any) {
      console.error(err.response?.data || err.message);

      toast.error(err.response?.data?.message || "Failed to fetch books");
    } finally {
      setLoading(false);
    }
  };

  // Open Add Modal
  const openAddModal = () => {
    setEditingBook(null);

    setFormData({
      title: "",
      author: "",
      publishedYear: "",
    });

    setShowModal(true);
  };

  // Open Edit Modal
  const openEditModal = (book: any) => {
    setEditingBook(book);

    setFormData({
      title: book.title,
      author: book.author,
      publishedYear: book.publishedYear,
    });

    setShowModal(true);
  };

  // Save Book
  const saveBook = async () => {
    try {
      if (!formData.title || !formData.author || !formData.publishedYear) {
        toast.error("All fields are required");
        return;
      }

      if (editingBook) {
        await api.put(`/books/${editingBook._id}`, formData);

        toast.success("Book updated successfully");
      } else {
        await api.post("/books", formData);

        toast.success("Book added successfully");
      }

      setShowModal(false);

      fetchBooks();
    } catch (err: any) {
      console.error(err.response?.data || err.message);

      toast.error(err.response?.data?.message || "Failed to save book");
    }
  };

  // Delete Book
  const deleteBook = async (id: string) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this book?",
    );

    if (!confirmDelete) return;

    try {
      await api.delete(`/books/${id}`);

      toast.success("Book deleted successfully");

      fetchBooks();
    } catch (err: any) {
      console.error(err.response?.data || err.message);

      toast.error(err.response?.data?.message || "Failed to delete book");
    }
  };

  // Borrow / Return
  const toggleStatus = async (id: string, current: string) => {
    try {
      const newStatus = current === "available" ? "borrowed" : "available";

      await api.patch(`/books/${id}/status`, {
        status: newStatus,
      });

      if (newStatus === "borrowed") {
        toast.success("Book borrowed successfully");
      } else {
        toast.success("Book returned successfully");
      }

      fetchBooks();
    } catch (err: any) {
      console.error(err.response?.data || err.message);

      toast.error(err.response?.data?.message || "Failed to update status");
    }
  };

  // Logout
  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");

    toast.success("Logged out successfully");

    setTimeout(() => {
      window.location.href = "/";
    }, 1000);
  };

  // Protected Route
  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      toast.error("Please login first");

      setTimeout(() => {
        window.location.href = "/";
      }, 1000);
    }

    fetchBooks();
  }, []);

  // Search + Filter
  const filteredBooks = useMemo(() => {
    return books.filter((book) => {
      const matchesSearch = `${book.title} ${book.author}`
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesFilter = filter === "all" ? true : book.status === filter;

      return matchesSearch && matchesFilter;
    });
  }, [books, search, filter]);

  // PAGINATION LOGIC
  const totalPages = Math.ceil(filteredBooks.length / booksPerPage);

  const startIndex = (currentPage - 1) * booksPerPage;

  const paginatedBooks = filteredBooks.slice(
    startIndex,
    startIndex + booksPerPage,
  );

  return (
    <div className="min-h-screen bg-slate-100">
      {/* HEADER */}
      <div className="bg-gradient-to-r from-white-300 to-blue-400 shadow-lg px-6 py-5 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        {/* LEFT */}
        <div className="flex items-center gap-4 text-blue-400">
          <div className="bg-white/20 p-3 rounded-2xl">
            <BookOpen size={30} />
          </div>

          <div>
            <h1 className="text-3xl font-bold">Library Dashboard</h1>
          </div>
        </div>

        {/* CONTROLS */}
        <div className="flex flex-wrap items-center gap-3">
          {/* Search */}
          <div className="bg-white rounded-xl px-4 py-2 flex items-center shadow-md w-full md:w-72">
            <Search className="text-gray-400 mr-2" size={18} />

            <input
              type="text"
              placeholder="Search books..."
              className="outline-none w-full"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setCurrentPage(1);
              }}
            />
          </div>

          {/* Filter */}
          <select
            value={filter}
            onChange={(e) => {
              setFilter(e.target.value);
              setCurrentPage(1);
            }}
            className="px-4 py-2 rounded-xl border border-gray-200 shadow-sm outline-none bg-white"
          >
            <option value="all">All</option>
            <option value="available">Available</option>
            <option value="borrowed">Borrowed</option>
          </select>

          {/* Add Book */}
          {role === "admin" && (
            <button
              onClick={openAddModal}
              className="bg-indigo-100 text-indigo-700 px-4 py-2 rounded-xl font-semibold shadow hover:bg-indigo-200 transition flex items-center gap-2"
            >
              <Plus size={18} />
              Add Book
            </button>
          )}

          {/* Logout */}
          <button
            onClick={logout}
            className="bg-red-100 text-red-600 px-4 py-2 rounded-xl shadow hover:bg-red-200 transition flex items-center gap-2"
          >
            <LogOut size={18} />
            Logout
          </button>
          {/* ROLE BADGE */}
          <div
            className={`ml-2 px-4 py-2 rounded-full text-sm font-semibold flex items-center gap-2 shadow-md ${
              role === "admin"
                ? "bg-red-100 text-red-600"
                : "bg-green-100 text-green-700"
            }`}
          >
            <ShieldCheck size={16} />
            {role === "admin" ? "Admin" : "User"}
          </div>
        </div>
      </div>

      {/* BODY */}
      <div className="p-6">
        {/* STATS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          {/* TOTAL */}
          <div className="bg-gradient-to-r from-indigo-400 to-blue-400 rounded-2xl p-4 text-white shadow-md">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm opacity-90">Total Books</p>

                <h2 className="text-3xl font-bold mt-1">{books.length}</h2>
              </div>

              <div className="bg-white/20 p-3 rounded-xl">
                <BookOpen size={24} />
              </div>
            </div>
          </div>

          {/* AVAILABLE */}
          <div className="bg-gradient-to-r from-emerald-400 to-green-500 rounded-2xl p-4 text-white shadow-md">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm opacity-90">Available</p>

                <h2 className="text-3xl font-bold mt-1">
                  {books.filter((b) => b.status === "available").length}
                </h2>
              </div>

              <div className="bg-white/20 p-3 rounded-xl">
                <RefreshCcw size={24} />
              </div>
            </div>
          </div>

          {/* BORROWED */}
          <div className="bg-gradient-to-r from-rose-400 to-red-500 rounded-2xl p-4 text-white shadow-md">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm opacity-90">Borrowed</p>

                <h2 className="text-3xl font-bold mt-1">
                  {books.filter((b) => b.status === "borrowed").length}
                </h2>
              </div>

              <div className="bg-white/20 p-3 rounded-xl">
                <Trash2 size={24} />
              </div>
            </div>
          </div>
        </div>

        {/* LOADING SKELETON */}
        {loading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div
                key={i}
                className="bg-white p-6 rounded-3xl shadow animate-pulse"
              >
                <div className="h-6 bg-gray-200 rounded w-2/3 mb-4"></div>

                <div className="h-4 bg-gray-200 rounded w-1/2 mb-6"></div>

                <div className="space-y-3 mb-6">
                  <div className="h-4 bg-gray-200 rounded"></div>

                  <div className="h-4 bg-gray-200 rounded"></div>
                </div>

                <div className="flex gap-2">
                  <div className="h-10 bg-gray-200 rounded-xl flex-1"></div>

                  <div className="h-10 w-10 bg-gray-200 rounded-xl"></div>

                  <div className="h-10 w-10 bg-gray-200 rounded-xl"></div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* BOOKS */}
        {!loading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {paginatedBooks.map((b) => (
              <div
                key={b._id}
                className="bg-white rounded-3xl shadow-md p-6 hover:shadow-xl transition duration-300 border border-gray-100"
              >
                {/* TOP */}
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h2 className="text-2xl font-bold text-gray-800 mb-1">
                      {b.title}
                    </h2>

                    <p className="text-gray-500">by {b.author}</p>
                  </div>

                  <div
                    className={`px-3 py-1 rounded-full text-sm font-medium ${
                      b.status === "available"
                        ? "bg-green-100 text-green-600"
                        : "bg-red-100 text-red-500"
                    }`}
                  >
                    {b.status}
                  </div>
                </div>

                {/* INFO */}
                <div className="space-y-2 text-gray-600 mb-6">
                  <p>
                    <span className="font-semibold">Published:</span>{" "}
                    {b.publishedYear}
                  </p>

                  <p>
                    <span className="font-semibold">Book ID:</span>{" "}
                    {b._id.slice(0, 10)}...
                  </p>
                </div>

                {/* BUTTONS */}
                <div className="flex gap-2">
                  {/* Borrow */}
                  <button
                    onClick={() => toggleStatus(b._id, b.status)}
                    className={`flex-1 py-2 rounded-xl font-medium transition flex items-center justify-center gap-2 ${
                      b.status === "available"
                        ? "bg-indigo-100 text-indigo-700 hover:bg-indigo-200"
                        : "bg-green-100 text-green-700 hover:bg-green-200"
                    }`}
                  >
                    <RefreshCcw size={18} />

                    {b.status === "available" ? "Borrow" : "Return"}
                  </button>

                  {/* Edit */}
                  {role === "admin" && (
                    <button
                      onClick={() => openEditModal(b)}
                      className=" text-yellow-700 px-4 rounded-xl hover:bg-yellow-200 transition"
                    >
                      <Pencil size={18} />
                    </button>
                  )}

                  {/* Delete */}
                  {role === "admin" && (
                    <button
                      onClick={() => deleteBook(b._id)}
                      className="text-red-600 px-4 rounded-xl hover:bg-red-200 transition"
                    >
                      <Trash2 size={18} />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* EMPTY STATE */}
        {!loading && filteredBooks.length === 0 && (
          <div className="bg-white rounded-3xl shadow-md p-16 text-center mt-6">
            <div className="text-7xl mb-5">📚</div>

            <h2 className="text-3xl font-bold text-gray-700 mb-3">
              No Books Available
            </h2>

            <p className="text-gray-500">
              Try adding books or changing filters
            </p>
          </div>
        )}

        {/* PAGINATION */}
        {!loading && filteredBooks.length > 0 && (
          <div className="flex items-center justify-center gap-3 mt-10">
            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((prev) => prev - 1)}
              className="px-4 py-2 rounded-xl bg-white shadow disabled:opacity-40"
            >
              Prev
            </button>

            <div className="bg-indigo-100 text-indigo-700 px-5 py-2 rounded-xl font-semibold">
              Page {currentPage} of {totalPages}
            </div>

            <button
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage((prev) => prev + 1)}
              className="px-4 py-2 rounded-xl bg-white shadow disabled:opacity-40"
            >
              Next
            </button>
          </div>
        )}
      </div>

      {/* MODAL */}
      {showModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 px-4">
          <div className="bg-white rounded-3xl w-full max-w-md p-6 shadow-2xl">
            {/* HEADER */}
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-800">
                {editingBook ? "Edit Book" : "Add New Book"}
              </h2>

              <button
                onClick={() => setShowModal(false)}
                className="text-gray-500 hover:text-red-500"
              >
                <X />
              </button>
            </div>

            {/* TITLE */}
            <div className="mb-4">
              <label className="block mb-2 text-sm font-medium text-gray-600">
                Title
              </label>

              <input
                type="text"
                value={formData.title}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    title: e.target.value,
                  })
                }
                className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-300"
                placeholder="Enter title"
              />
            </div>

            {/* AUTHOR */}
            <div className="mb-4">
              <label className="block mb-2 text-sm font-medium text-gray-600">
                Author
              </label>

              <input
                type="text"
                value={formData.author}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    author: e.target.value,
                  })
                }
                className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-300"
                placeholder="Enter author"
              />
            </div>

            {/* YEAR */}
            <div className="mb-6">
              <label className="block mb-2 text-sm font-medium text-gray-600">
                Published Year
              </label>

              <input
                type="number"
                value={formData.publishedYear}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    publishedYear: e.target.value,
                  })
                }
                className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-300"
                placeholder="Enter year"
              />
            </div>

            {/* BUTTONS */}
            <div className="flex gap-3">
              <button
                onClick={() => setShowModal(false)}
                className="flex-1 border border-gray-300 py-3 rounded-xl font-medium hover:bg-gray-100 transition"
              >
                Cancel
              </button>

              <button
                onClick={saveBook}
                className="flex-1 bg-indigo-100 text-indigo-700 py-3 rounded-xl font-medium hover:bg-indigo-200 transition"
              >
                {editingBook ? "Update Book" : "Add Book"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
