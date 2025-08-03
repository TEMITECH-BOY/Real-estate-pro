import React, { useEffect, useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";
import InquiryForm from "../components/InquiryForm";
import ListingsFilter from "../components/listingsFilter";
import Listings from "../components/listings";


const Dashboard = () => {
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);
  const [cart, setCart] = useState({ items: [], total_price: 0 }); // ✅ default instead of null
  const [error, setError] = useState(null);
  const [showCart, setShowCart] = useState(false);

  // Fetch profile & cart on mount
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await api.get("profile/");
        setProfile(res.data);
      } catch {
        setError("Failed to load profile. Please log in again.");
      }
    };

    const fetchCart = async () => {
      try {
        const res = await api.get("cart/");
        setCart(res.data);
      } catch {
        console.error("Failed to load cart");
      }
    };

    fetchProfile();
    fetchCart();
  }, []);

  // Payment handler
  const handlePay = async () => {
    try {
      const res = await api.post("payments/checkout/");
      window.location.href = res.data.authorization_url;
    } catch (error) {
      console.error(error.response?.data || error);
      alert("Payment failed to start");
    }
  };



  // Logout handler
  const handleLogout = () => {
    localStorage.removeItem("access");
    localStorage.removeItem("refresh");
    delete api.defaults.headers["Authorization"];
    navigate("/login");
  };

  // Add to cart handler
  const addToCart = async (listingId) => {
    try {
      await api.post("add/", { listing: listingId });
      const res = await api.get("cart/");
      setCart(res.data);
      alert("✅ Added to cart!");
    } catch {
      alert("❌ Failed to add to cart");
    }
  };

  // Remove from cart handler
  const removeFromCart = async (listingId) => {
    try {
      await api.delete("remove/", { data: { listing: listingId } });
      const res = await api.get("cart/");
      setCart(res.data);
    } catch {
      alert("❌ Failed to remove from cart");
    }
  };

  console.log("showCart:", showCart); // ✅ to confirm toggle works

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-4xl mx-auto bg-white p-6 rounded-2xl shadow-md">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold text-orange-500">
            Welcome to your Dashboard
          </h1>
          <div className="flex gap-2">
            <button
              onClick={() => setShowCart(!showCart)}
              className="bg-teal-500 text-white px-3 py-2 rounded hover:bg-teal-600"
            >
              🛒 {showCart ? "Hide Cart" : "View Cart"}
            </button>
            <button
              onClick={handleLogout}
              className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
            >
              Logout
            </button>
          </div>
        </div>

        {error && <p className="text-red-500 mt-4">{error}</p>}

        {profile ? (
          <>
            {/* Profile */}
            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-gray-50 p-4 rounded-xl shadow">
                <h2 className="text-lg font-semibold mb-2">Your Profile</h2>
                <p>
                  <strong>Name:</strong> {profile.fullname}
                </p>
                <p>
                  <strong>Email:</strong> {profile.user?.email}
                </p>
                <p>
                  <strong>Phone:</strong> {profile.phone}
                </p>
                <p>
                  <strong>Gender:</strong> {profile.gender}
                </p>
              </div>
            </div>
            {/* Cart */}
            {showCart && (
              <div className="mt-6 bg-gray-50 p-4 rounded-xl shadow">
                <h2 className="text-xl font-semibold mb-2">🛒 Your Cart</h2>
                {cart.items.length === 0 ? (
                  <p>Your cart is empty.</p>
                ) : (
                  <>
                    {cart.items.map((item) => (
                      <div
                        key={item.id}
                        className="flex justify-between items-center mb-2"
                      >
                        <span>
                          {item.listing_title} - ₦{item.price}
                        </span>
                        <button
                          onClick={() => removeFromCart(item.listing)}
                          className="text-red-500 hover:text-red-700"
                        >
                          Remove
                        </button>
                      </div>
                    ))}
                    <p className="font-semibold mt-2">
                      Total: ₦{cart.total_price}
                    </p>
                    <button
                      onClick={handlePay}
                      className="mt-4 bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
                    >
                      Pay Now
                    </button>
                  </>
                )}
              </div>
            )}

            {/* Listings */}
            <div className="mt-6">
              <h2 className="text-xl font-bold mb-4">Listings</h2>
              <Listings addToCart={addToCart} />
            </div>

            {/* Filter */}
            <div className="mt-6">
              <ListingsFilter />
            </div>

            {/* Inquiries */}
            <div className="mt-6">
              <h2 className="text-xl font-bold mb-4">Your Inquiries</h2>
              <InquiryForm />
            </div>
          </>
        ) : (
          <p className="mt-4">Loading profile...</p>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
