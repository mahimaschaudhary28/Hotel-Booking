import { useNavigate } from "react-router-dom";
import {
  FaHeart,
  FaMapMarkerAlt,
  FaStar,
  FaArrowRight,
} from "react-icons/fa";
import toast from "react-hot-toast";

export default function Hotel(props) {
  const navigate = useNavigate();

  function addWishlist() {
    let data = JSON.parse(localStorage.getItem("wishlist")) || [];

    const check = data.find((el) => el.id === props.id);

    if (check) {
      toast.error("Hotel already in wishlist ❤️");
      return;
    }

    data.push({
      id: props.id,
      name: props.name,
      thumbnail: props.thumbnail,
      location: props.location,
      rating: props.rating,
      price: props.price,
      description: props.description,
    });

    localStorage.setItem("wishlist", JSON.stringify(data));

    toast.success("Added to Wishlist 🎉");
  }

  return (
    <div
      style={{
        width: "92%",
        maxWidth: "1200px",
        margin: "25px auto",
        background: "#fff",
        borderRadius: "22px",
        overflow: "hidden",
        boxShadow: "0 12px 35px rgba(0,0,0,.08)",
        transition: ".35s",
        display: "flex",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-8px)";
        e.currentTarget.style.boxShadow =
          "0 18px 40px rgba(0,0,0,.15)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow =
          "0 12px 35px rgba(0,0,0,.08)";
      }}
    >
      <div
        style={{
          width: "360px",
          minWidth: "360px",
          position: "relative",
        }}
      >
        <img
          src={props.thumbnail}
          alt={props.name}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />

        <div
          style={{
            position: "absolute",
            top: "15px",
            left: "15px",
            background: "#2563eb",
            color: "white",
            padding: "8px 14px",
            borderRadius: "50px",
            display: "flex",
            alignItems: "center",
            gap: "6px",
          }}
        >
          <FaStar color="#FFD700" />
          {props.rating}
        </div>
      </div>

      <div
        style={{
          flex: 1,
          padding: "28px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <div>
          <h2>{props.name}</h2>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              color: "#6b7280",
              margin: "15px 0",
            }}
          >
            <FaMapMarkerAlt color="#2563eb" />
            {props.location}
          </div>

          <p
            style={{
              lineHeight: "30px",
              color: "#4b5563",
            }}
          >
            {props.description.slice(0, 170)}...
          </p>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginTop: "30px",
          }}
        >
          <div>
            <small style={{ color: "#6b7280" }}>Starting From</small>

            <h2
              style={{
                color: "#2563eb",
                marginTop: "6px",
              }}
            >
              ₹{Math.ceil(props.price)}
            </h2>
          </div>

          <div
            style={{
              display: "flex",
              gap: "15px",
            }}
          >
            <button
              onClick={addWishlist}
              style={{
                padding: "14px 20px",
                border: "none",
                borderRadius: "12px",
                background: "#ef4444",
                color: "white",
                display: "flex",
                alignItems: "center",
                gap: "10px",
                cursor: "pointer",
              }}
            >
              <FaHeart />
              Wishlist
            </button>

            <button
              onClick={() => navigate(`/detail/${props.id}`)}
              style={{
                padding: "14px 22px",
                border: "none",
                borderRadius: "12px",
                background: "#2563eb",
                color: "white",
                display: "flex",
                alignItems: "center",
                gap: "10px",
                cursor: "pointer",
              }}
            >
              View Details
              <FaArrowRight />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}