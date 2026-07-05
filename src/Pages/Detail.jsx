import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  FaArrowLeft,
  FaHeart,
  FaMapMarkerAlt,
  FaStar,
  FaWifi,
  FaSwimmingPool,
  FaParking,
  FaUtensils,
} from "react-icons/fa";

export default function Detail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [hotel, setHotel] = useState({});
  const [loading, setLoading] = useState(true);

  async function getHotel() {
    try {
      setLoading(true);

      const response = await fetch(
        `https://demohotelsapi.pythonanywhere.com/hotels/${id}`
      );

      const result = await response.json();

      setHotel(result.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    getHotel();

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, []);

  function addWishlist() {
    let data = JSON.parse(localStorage.getItem("wishlist")) || [];

    let check = data.find((el) => el.id === hotel.id);

    if (check) {
      alert("Hotel already added to Wishlist");
      return;
    }

    data.push(hotel);

    localStorage.setItem("wishlist", JSON.stringify(data));

    alert("Hotel added to Wishlist");
  }

  if (loading) {
    return (
      <h2
        style={{
          textAlign: "center",
          marginTop: "100px",
        }}
      >
        Loading Hotel...
      </h2>
    );
  }

  return (
    <div
      style={{
        width: "92%",
        maxWidth: "1300px",
        margin: "30px auto 60px",
      }}
    >
      <button
        onClick={() => navigate(-1)}
        className="primary-btn"
        style={{
          display: "flex",
          alignItems: "center",
          gap: "10px",
          marginBottom: "30px",
        }}
      >
        <FaArrowLeft />
        Back
      </button>

      <div
        style={{
          background: "white",
          borderRadius: "25px",
          overflow: "hidden",
          boxShadow: "0 15px 40px rgba(0,0,0,.08)",
        }}
      >
        <img
          src={hotel.thumbnail}
          alt={hotel.name}
          style={{
            width: "100%",
            height: "500px",
            objectFit: "cover",
          }}
        />

        <div
          style={{
            padding: "40px",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: "30px",
            }}
          >
            <div
              style={{
                flex: "1",
                minWidth: "300px",
              }}
            >
              <h1
                style={{
                  marginBottom: "15px",
                  color: "#111827",
                }}
              >
                {hotel.name}
              </h1>

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "20px",
                  marginBottom: "25px",
                  flexWrap: "wrap",
                }}
              >
                <span
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    color: "#2563eb",
                    fontWeight: "600",
                  }}
                >
                  <FaMapMarkerAlt />
                  {hotel.location}
                </span>

                <span
                  style={{
                    background: "#2563eb",
                    color: "white",
                    padding: "8px 16px",
                    borderRadius: "50px",
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                  }}
                >
                  <FaStar color="#FFD700" />
                  {hotel.rating}
                </span>
              </div>

              <p
                style={{
                  lineHeight: "32px",
                  color: "#4b5563",
                  fontSize: "17px",
                }}
              >
                {hotel.description}
              </p>

              <h2
                style={{
                  marginTop: "40px",
                  marginBottom: "20px",
                }}
              >
                Hotel Amenities
              </h2>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))",
                  gap: "15px",
                }}
              >
                {[
                  {
                    icon: <FaWifi />,
                    text: "Free WiFi",
                  },
                  {
                    icon: <FaSwimmingPool />,
                    text: "Swimming Pool",
                  },
                  {
                    icon: <FaParking />,
                    text: "Free Parking",
                  },
                  {
                    icon: <FaUtensils />,
                    text: "Breakfast Included",
                  },
                ].map((item, index) => (
                  <div
                    key={index}
                    style={{
                      background: "#f8fafc",
                      borderRadius: "14px",
                      padding: "18px",
                      display: "flex",
                      alignItems: "center",
                      gap: "12px",
                      fontWeight: "600",
                    }}
                  >
                    <span
                      style={{
                        color: "#2563eb",
                        fontSize: "22px",
                      }}
                    >
                      {item.icon}
                    </span>

                    {item.text}
                  </div>
                ))}
              </div>
            </div>

            <div
              style={{
                width: "320px",
                background: "#f8fafc",
                borderRadius: "20px",
                padding: "30px",
                height: "fit-content",
                boxShadow: "0 8px 20px rgba(0,0,0,.05)",
              }}
            >
              <h3
                style={{
                  color: "#6b7280",
                }}
              >
                Starting From
              </h3>

              <h1
                style={{
                  color: "#2563eb",
                  margin: "10px 0",
                }}
              >
                ₹{Math.ceil(hotel.price)}
              </h1>

              <p
                style={{
                  color: "#6b7280",
                  marginBottom: "30px",
                }}
              >
                Per Night
              </p>

              <button
                onClick={addWishlist}
                style={{
                  width: "100%",
                  padding: "16px",
                  background: "#ef4444",
                  color: "white",
                  border: "none",
                  borderRadius: "12px",
                  fontSize: "16px",
                  fontWeight: "600",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  gap: "10px",
                  cursor: "pointer",
                }}
              >
                <FaHeart />
                Add To Wishlist
              </button>

              <button
                style={{
                  width: "100%",
                  marginTop: "15px",
                  padding: "16px",
                  background: "#2563eb",
                  color: "white",
                  border: "none",
                  borderRadius: "12px",
                  fontSize: "16px",
                  fontWeight: "600",
                  cursor: "pointer",
                }}
              >
                Book Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}