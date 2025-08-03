import NavBar from "./NavBar";




const Hero = ({ search, setSearch, category, setCategory }) => (
  <section className="w-full h-screen bg-[url('/hero.avif')] bg-cover bg-center flex flex-col">
    {/* Navbar */}
    <div className="w-full">
      <NavBar />
    </div>

    {/* Hero Content */}
    <div className="flex-grow flex items-center justify-center px-4 md:px-8 ">
      <div className=" bg-opacity-40 p-6 md:p-12 rounded-md text-center text-white w-full max-w-3xl mt-8">
        <h1 className="text-xl sm:text-2xl md:text-3xl font-semibold mb-4 leading-tight">
          Find Your Perfect Home — Buy, Rent, or Sell with Confidence
        </h1>
        <p className="text-base sm:text-lg md:text-xl mb-6">
          Discover the best properties in your area. Whether you're looking for
          a dream home, a rental, or ready to sell — we make the process smooth,
          simple, and secure.
        </p>
      
        {/* ✅ Search and Category */}
       
      </div>
    </div>
  </section>
);

export default Hero;
