import React, { useState, useEffect } from "react";
import api from "../api/axios";

const ListingsFilter = () => {
  const [listings, setListings] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");

  useEffect(() => {
    fetchListings();
  }, [search, category]); // refetch when search/category changes

  const fetchListings = async () => {
    try {
      // build query string dynamically
      let query = "?";
      if (search) query += `search=${encodeURIComponent(search)}&`;
      if (category) query += `category=${encodeURIComponent(category)}&`;

      const res = await api.get(`listings/${query}`);
      setListings(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-4">
      <h2 className="text-2xl font-bold mb-4">Filter Listings</h2>

      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search listings..."
          className="border p-2 flex-1"
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="border p-2"
        >
          <option value="">All Categories</option>
          <option value="sale">For Sale</option>
          <option value="rent">For Rent</option>
        </select>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {listings.length > 0 ? (
          listings.map((listing) => (
            <div key={listing.id} className="border rounded p-4 shadow ">
              <img className="w-full h-48 object-cover mb-4 rounded" 
                    src={listing.image || "/default-image.jpg"}/>
              <h3 className="text-lg font-semibold">{listing.title}</h3>
              <p className="text-gray-600">{listing.description}</p>
              <p className="text-sm text-orange-500 mt-1">
                Category: {listing.category}
              </p>
            </div>
          ))
        ) : (
          <p className="text-gray-500">No listings found.</p>
        )}
      </div>
    </div>
  );
};

export default ListingsFilter;
