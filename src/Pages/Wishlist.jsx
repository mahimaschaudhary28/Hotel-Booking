import { useEffect, useState } from "react";
import { FaHeart, FaHotel, FaRupeeSign } from "react-icons/fa";
import WishlistCard from "../Components/WishlistCard";

export default function Wishlist() {
  const [wishlist, setWishlist] = useState([]);

  function getWishlist() {
    const data = JSON.parse(localStorage.getItem("wishlist")) || [];
    setWishlist(data);
  }

  useEffect(() => {
    getWishlist();
  }, []);

  function removeHotel(id) {
    const data = wishlist.filter((hotel) => hotel.id !== id);

    localStorage.setItem("wishlist", JSON.stringify(data));

    setWishlist(data);
  }

  const totalPrice = wishlist.reduce(
    (sum, hotel) => sum + Math.ceil(hotel.price),
    0
  );

  return (
    <div
      style={{
        width: "92%",
        maxWidth: "1350px",
        margin: "40px auto",
      }}
    >
      {/* Header */}

      <div
        style={{
          background: "linear-gradient(135deg,#2563eb,#1d4ed8)",
          borderRadius: "22px",
          padding: "45px",
          color: "white",
          marginBottom: "35px",
          boxShadow: "0 12px 35px rgba(37,99,235,.25)",
        }}
      >
        <h1
          style={{
            marginBottom: "12px",
          }}
        >
          ❤️ My Wishlist
        </h1>

        <p
          style={{
            fontSize: "18px",
            opacity: ".95",
          }}
        >
          Save your favourite hotels and book them anytime.
        </p>
      </div>

      {wishlist.length === 0 ? (
        <div
          style={{
            background: "white",
            padding: "80px 30px",
            borderRadius: "20px",
            textAlign: "center",
            boxShadow: "0 12px 30px rgba(0,0,0,.08)",
          }}
        >
          <div
            style={{
              fontSize: "90px",
              marginBottom: "20px",
            }}
          >
            💔
          </div>

          <h2>No Hotels in Wishlist</h2>

          <p
            style={{
              marginTop: "10px",
              color: "#6b7280",
            }}
          >
            Start exploring and add your favourite hotels.
          </p>
        </div>
      ) : (
        <div
          style={{
            display: "flex",
            gap: "30px",
            alignItems: "flex-start",
            flexWrap: "wrap",
          }}
        >
          {/* Left */}

          <div
            style={{
              flex: "1",
              minWidth: "700px",
              display: "flex",
              flexDirection: "column",
              gap: "25px",
            }}
          >
            {wishlist.map((hotel) => (
              <WishlistCard
                key={hotel.id}
                id={hotel.id}
                name={hotel.name}
                thumbnail={hotel.thumbnail}
                location={hotel.location}
                price={hotel.price}
                rating={hotel.rating}
                removeHotel={removeHotel}
              />
            ))}
          </div>

          {/* Summary */}

          <div
            style={{
              width: "330px",
              background: "white",
              borderRadius: "20px",
              padding: "30px",
              boxShadow: "0 12px 30px rgba(0,0,0,.08)",
              position: "sticky",
              top: "100px",
            }}
          >
            <h2
              style={{
                marginBottom: "30px",
                color: "#111827",
              }}
            >
              Wishlist Summary
            </h2>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "15px",
                marginBottom: "25px",
              }}
            >
              <div
                style={{
                  width: "55px",
                  height: "55px",
                  borderRadius: "14px",
                  background: "#dbeafe",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  color: "#2563eb",
                  fontSize: "22px",
                }}
              >
                <FaHotel />
              </div>

              <div>
                <p
                  style={{
                    color: "#6b7280",
                  }}
                >
                  Hotels Saved
                </p>

                <h2>{wishlist.length}</h2>
              </div>
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "15px",
                marginBottom: "35px",
              }}
            >
              <div
                style={{
                  width: "55px",
                  height: "55px",
                  borderRadius: "14px",
                  background: "#dcfce7",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  color: "#16a34a",
                  fontSize: "22px",
                }}
              >
                <FaRupeeSign />
              </div>

              <div>
                <p
                  style={{
                    color: "#6b7280",
                  }}
                >
                  Total Price
                </p>

                <h2>₹ {totalPrice}</h2>
              </div>
            </div>

            <button
              style={{
                width: "100%",
                padding: "16px",
                border: "none",
                borderRadius: "12px",
                background: "#2563eb",
                color: "white",
                fontSize: "16px",
                fontWeight: "600",
                cursor: "pointer",
              }}
            >
              Book All Hotels
            </button>

            <button
              style={{
                width: "100%",
                marginTop: "15px",
                padding: "16px",
                border: "2px solid #2563eb",
                borderRadius: "12px",
                background: "white",
                color: "#2563eb",
                fontSize: "16px",
                fontWeight: "600",
                cursor: "pointer",
              }}
            >
              Continue Exploring
            </button>
          </div>
        </div>
      )}
    </div>
  );
}