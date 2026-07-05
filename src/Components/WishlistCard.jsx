import {
  FaHeart,
  FaMapMarkerAlt,
  FaStar,
  FaTrashAlt,
} from "react-icons/fa";

export default function WishlistCard(props) {
  return (
    <div
      style={{
        background: "#fff",
        borderRadius: "20px",
        overflow: "hidden",
        boxShadow: "0 10px 30px rgba(0,0,0,.08)",
        display: "flex",
        transition: ".35s",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-6px)";
        e.currentTarget.style.boxShadow =
          "0 18px 35px rgba(0,0,0,.15)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow =
          "0 10px 30px rgba(0,0,0,.08)";
      }}
    >
      {/* Hotel Image */}

      <div
        style={{
          width: "280px",
          minWidth: "280px",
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
            right: "15px",
            background: "#ef4444",
            width: "45px",
            height: "45px",
            borderRadius: "50%",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            color: "white",
            fontSize: "18px",
          }}
        >
          <FaHeart />
        </div>
      </div>

      {/* Details */}

      <div
        style={{
          flex: 1,
          padding: "25px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <div>
          <h2
            style={{
              color: "#111827",
              marginBottom: "15px",
            }}
          >
            {props.name}
          </h2>

          <div
            style={{
              display: "flex",
              gap: "25px",
              flexWrap: "wrap",
              marginBottom: "20px",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                color: "#6b7280",
              }}
            >
              <FaMapMarkerAlt color="#2563eb" />
              {props.location}
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                background: "#2563eb",
                color: "white",
                padding: "8px 14px",
                borderRadius: "50px",
                fontWeight: "600",
              }}
            >
              <FaStar color="#FFD700" />
              {props.rating}
            </div>
          </div>
        </div>

        {/* Bottom */}

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "20px",
          }}
        >
          <div>
            <p
              style={{
                color: "#6b7280",
                marginBottom: "6px",
              }}
            >
              Total Price
            </p>

            <h2
              style={{
                color: "#2563eb",
                margin: 0,
                fontSize: "32px",
              }}
            >
              ₹{Math.ceil(props.price)}
            </h2>
          </div>

          <button
            onClick={() => props.removeHotel(props.id)}
            style={{
              background: "#ef4444",
              color: "white",
              border: "none",
              borderRadius: "12px",
              padding: "14px 24px",
              display: "flex",
              alignItems: "center",
              gap: "10px",
              fontWeight: "600",
              fontSize: "15px",
              cursor: "pointer",
            }}
          >
            <FaTrashAlt />
            Remove Hotel
          </button>
        </div>
      </div>
    </div>
  );
}