import { useState, useEffect } from "react";
import Hero from "../components/hero.jsx";
import Listings from "../components/homepageListings.jsx";



const Home = () => {
  const [listings, setListings] = useState([]);
  const [category, setCategory] = useState("all");
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetch("http://localhost:8000/api/listings/")
      .then((res) => res.json())
      .then((data) => setListings(data))
      .catch((err) => console.error("Failed to load listings", err));
  }, []);

  const filtered = listings.filter(
    (l) =>
      (category === "all" || l.category === category) &&
      l.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      {" "}
      <main className="w-full flex flex-col items-center gap-8">
        <Hero
          search={search}
          setSearch={setSearch}
          category={category}
          setCategory={setCategory}
        />
        <Listings listings={filtered} />
    
      </main>
    </>
  );
};

export default Home;
