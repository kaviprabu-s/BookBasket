import { jwtDecode } from "jwt-decode";
import React, { useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function AddBooks() {
  const [book, setBook] = useState({
    title: "",
    author: "",
    isbn: "",
    publisher: "",
    category: "",
    quantity: 1,
    description: "",
    cover: null,
  });

  const categories = ["Fiction", "Non-Fiction", "Science", "History", "Biography", "Technology"];

  const getDonorIdFromToken = () => {
    const token = localStorage.getItem("token");
    if (!token) return null;
    try {
      const decoded = jwtDecode(token);      
      return decoded.nameid; // Adjust if token uses a different claim
    } catch (err) {
      console.error("Failed to decode token:", err);
      return null;
    }
  };

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "cover") {
      setBook({ ...book, cover: files[0] });
    } else {
      setBook({ ...book, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const donorId = getDonorIdFromToken();
    if (!donorId) {
      toast.error("Donor not logged in!");
      return;
    }

    try {
      const formData = new FormData();
      formData.append("DonorId", donorId);
      for (let key in book) {
        formData.append(key, book[key]);
      }

      const response = await fetch("http://localhost:5275/api/Donor/addBook", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) throw new Error("Failed to add book");

      toast.success("Book added successfully!");

      // Reset form
      setBook({
        title: "",
        author: "",
        isbn: "",
        publisher: "",
        category: "",
        quantity: 1,
        description: "",
        cover: null,
      });
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <div className="container">
      <h2 className="mb-4 text-primary">Add New Book</h2>

      <form onSubmit={handleSubmit}>
        {/* Row 1: Title | Author | ISBN */}
        <div className="row mb-3">
          <div className="col-md-4">
            <label className="form-label">Title *</label>
            <input
              type="text"
              name="title"
              className="form-control"
              value={book.title}
              onChange={handleChange}
              required
            />
          </div>
          <div className="col-md-4">
            <label className="form-label">Author *</label>
            <input
              type="text"
              name="author"
              className="form-control"
              value={book.author}
              onChange={handleChange}
              required
            />
          </div>
          <div className="col-md-4">
            <label className="form-label">ISBN *</label>
            <input
              type="text"
              name="isbn"
              className="form-control"
              value={book.isbn}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        {/* Row 2: Publisher | Category | Quantity */}
        <div className="row mb-3">
          <div className="col-md-4">
            <label className="form-label">Publisher</label>
            <input
              type="text"
              name="publisher"
              className="form-control"
              value={book.publisher}
              onChange={handleChange}
            />
          </div>
          <div className="col-md-4">
            <label className="form-label">Category *</label>
            <select
              name="category"
              className="form-select"
              value={book.category}
              onChange={handleChange}
              required
            >
              <option value="">Select Category</option>
              {categories.map((cat, i) => (
                <option key={i} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
          <div className="col-md-4">
            <label className="form-label">Quantity *</label>
            <input
              type="number"
              name="quantity"
              className="form-control"
              value={book.quantity}
              min={1}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        {/* Row 3: Description */}
        <div className="mb-3">
          <label className="form-label">Description</label>
          <textarea
            name="description"
            className="form-control"
            value={book.description}
            onChange={handleChange}
            rows={3}
          ></textarea>
        </div>

        {/* Row 4: Cover Image */}
        <div className="mb-3">
          <label className="form-label">Cover Image</label>
          <input
            type="file"
            name="cover"
            className="form-control"
            accept="image/*"
            onChange={handleChange}
          />
        </div>

        <button type="submit" className="btn btn-primary">
          Add Book
        </button>
      </form>

      {/* Toast Container */}
      <ToastContainer position="top-right" autoClose={3000} />
    </div>
  );
}

export default AddBooks;
