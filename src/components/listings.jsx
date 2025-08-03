import React, { useEffect, useState } from "react";
import api from "../api/axios";

const Listings = ({ addToCart }) => {
  const [listings, setListings] = useState([]); // always start as an array
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("listings/")
      .then((res) => {
        // check if res.data is actually an array
        if (Array.isArray(res.data)) {
          setListings(res.data);
        }
        // if your backend sends { results: [...] } instead:
        else if (Array.isArray(res.data.results)) {
          setListings(res.data.results);
        } else {
          console.error("Unexpected response format:", res.data);
          setListings([]); // fallback to empty array
        }
      })
      .catch((err) => {
        console.error("Error loading listings", err);
        setListings([]); // fallback to empty array
      })
      .finally(() => setLoading(false));
  }, []);

  

  if (loading) return <p>Loading listings...</p>;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 px-4">
      {listings.length === 0 ? (
        <p className="col-span-full text-center">No listings available.</p>
      ) : (
        listings.map((listing) => (
          <div
            key={listing.id}
            className="bg-white rounded shadow overflow-hidden"
          >
            <img
              src={listing.image}
              alt={listing.title}
              className="w-full h-60 object-cover"
            />
            <div className="p-4">
              <h2 className="text-xl font-bold">{listing.title}</h2>
              <p className="text-gray-600 mt-2">₦{listing.price}</p>
              <button
                onClick={() => addToCart(listing.id)}
                className="mt-4 bg-orange-500 text-white px-3 py-1 rounded hover:bg-orange-600"
              >
                Add to Cart
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default Listings;
