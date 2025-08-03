import React, { useState, useEffect } from "react";
import api from "../api/axios";

const InquiryForm = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
    listing: "", // store selected listing ID
  });
  const [user, setUser] = useState(null);
  const [listings, setListings] = useState([]); // all listings
  const [status, setStatus] = useState({ type: "", message: "" });

  useEffect(() => {
    // Fetch logged-in user profile
    api
      .get("profile/")
      .then((res) => {
        setUser(res.data);
        setForm((f) => ({
          ...f,
          name: res.data.fullname || "",
          email: res.data.user?.email || "",
        }));
      })
      .catch(() => setUser(null));

    // Fetch all listings
    api
      .get("listings/")
      .then((res) => setListings(res.data))
      .catch((err) => console.error("Failed to load listings", err));
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: "", message: "" });

    try {
      await api.post("submit/", form);
      setStatus({ type: "success", message: "✅ Inquiry sent successfully!" });
      setForm({ name: "", email: "", message: "", listing: "" }); // reset form
    } catch (err) {
      console.error(err);
      setStatus({
        type: "error",
        message: "❌ Failed to send inquiry. Please try again.",
      });
    }
  };

  return (
    <div className="bg-white rounded-xl shadow p-6 max-w-xl mx-auto">
      <h2 className="text-xl font-semibold mb-4">Send an Inquiry</h2>

      {status.message && (
        <div
          className={`p-3 mb-4 rounded ${
            status.type === "success"
              ? "bg-green-100 text-green-700"
              : "bg-red-100 text-red-700"
          }`}
        >
          {status.message}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
      <div>
          <label className="block text-sm font-medium text-gray-700">
            User:
          </label>
          <input
            type="text"
            value={user ? user.fullname : "Not logged in"}
            readOnly
            className="border w-full p-2 bg-gray-100 cursor-not-allowed"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">
            Listing:
          </label>
          <select
            name="listing"
            value={form.listing}
            onChange={handleChange}
            required
            className="border w-full p-2"
          >
            <option value="">Select a listing</option>
            {listings.map((listing) => (
              <option key={listing.id} value={listing.id}>
                {listing.title} (ID: {listing.id})
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">
            Name:
          </label>
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            required
            className="border w-full p-2"
            placeholder="Your Name"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">
            Email:
          </label>
          <input
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            required
            className="border w-full p-2"
            placeholder="Your Email"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">
            Message:
          </label>
          <textarea
            name="message"
            value={form.message}
            onChange={handleChange}
            required
            className="border w-full p-2"
            placeholder="Your message"
          />
        </div>

        <button
          type="submit"
          className="bg-orange-500 text-white px-4 py-2 rounded hover:bg-orange-600"
        >
          Send Inquiry
        </button>
      </form>
    </div>
  );
};

export default InquiryForm;
