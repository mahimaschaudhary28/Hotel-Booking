import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FaSearch } from "react-icons/fa";
import Hotel from "../Components/Hotel";

export default function Home() {
  const PAGE_SIZE = 33;

  const [hotel, setHotel] = useState([]);
  const [filteredHotels, setFilteredHotels] = useState([]);
  const [total, setTotal] = useState(0);
  const [current, setCurrent] = useState(0);
  const [search, setSearch] = useState("");

  const url = `https://demohotelsapi.pythonanywhere.com/hotels?limit=${PAGE_SIZE}&skip=${current * PAGE_SIZE}`;

  async function dataFetch() {
    const res = await fetch(url);
    const data = await res.json();

    setHotel(data.data);
    setFilteredHotels(data.data);
    setTotal(data.count);
  }

  useEffect(() => {
    dataFetch();

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, [current]);

  useEffect(() => {
    setFilteredHotels(
      hotel.filter(
        (item) =>
          item.name.toLowerCase().includes(search.toLowerCase()) ||
          item.location.toLowerCase().includes(search.toLowerCase())
      )
    );
  }, [search, hotel]);

  const noOfPages = Math.ceil(total / PAGE_SIZE);

  function changePage(page) {
    if (page >= 0 && page < noOfPages) {
      setCurrent(page);
    }
  }

  let pages = [];

  if (noOfPages <= 7) {
    for (let i = 0; i < noOfPages; i++) pages.push(i);
  } else if (current <= 2) {
    pages = [0, 1, 2, 3, "...", noOfPages - 1];
  } else if (current >= noOfPages - 3) {
    pages = [
      0,
      "...",
      noOfPages - 4,
      noOfPages - 3,
      noOfPages - 2,
      noOfPages - 1,
    ];
  } else {
    pages = [
      0,
      "...",
      current - 1,
      current,
      current + 1,
      "...",
      noOfPages - 1,
    ];
  }

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 70 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="container"
      >
        <div className="hero">
          <div className="hero-content">
            <motion.h1
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.7 }}
            >
              Find Your Dream Stay
            </motion.h1>

            <p>Luxury Hotels • Resorts • Villas • Apartments</p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              style={{
                marginTop: "35px",
                display: "flex",
                justifyContent: "center",
              }}
            >
              <div
                style={{
                  width: "650px",
                  background: "white",
                  borderRadius: "50px",
                  padding: "8px",
                  display: "flex",
                  alignItems: "center",
                  boxShadow: "0 15px 30px rgba(0,0,0,.2)",
                }}
              >
                <FaSearch
                  style={{
                    marginLeft: "20px",
                    color: "#2563eb",
                  }}
                />

                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search hotels..."
                  style={{
                    flex: 1,
                    padding: "16px",
                    border: "none",
                    fontSize: "16px",
                  }}
                />

                <button className="primary-btn">
                  Search
                </button>
              </div>
            </motion.div>
          </div>
        </div>

        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: .8 }}
          style={{
            marginBottom: "30px",
          }}
        >
          Popular Hotels
        </motion.h2>

        {filteredHotels.map((hotel, index) => (
          <motion.div
            key={hotel.id}
            initial={{
              opacity: 0,
              y: 50,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              delay: index * 0.05,
            }}
          >
            <Hotel {...hotel} />
          </motion.div>
        ))}
      </motion.div>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "10px",
          margin: "50px 0",
          flexWrap: "wrap",
        }}
      >
        <button
          className="primary-btn"
          disabled={current === 0}
          onClick={() => changePage(current - 1)}
        >
          Previous
        </button>

        {pages.map((page, index) =>
          page === "..." ? (
            <span
              key={index}
              style={{
                padding: "15px",
              }}
            >
              ...
            </span>
          ) : (
            <motion.button
              whileHover={{
                scale: 1.15,
              }}
              whileTap={{
                scale: 0.9,
              }}
              key={page}
              onClick={() => changePage(page)}
              style={{
                width: "45px",
                height: "45px",
                border: "none",
                borderRadius: "10px",
                background:
                  current === page ? "#2563eb" : "white",
                color:
                  current === page ? "white" : "#111827",
                boxShadow:
                  "0 5px 15px rgba(0,0,0,.08)",
              }}
            >
              {page + 1}
            </motion.button>
          )
        )}

        <button
          className="primary-btn"
          disabled={current === noOfPages - 1}
          onClick={() => changePage(current + 1)}
        >
          Next
        </button>
      </div>
    </>
  );
}