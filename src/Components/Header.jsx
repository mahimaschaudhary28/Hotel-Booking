import { Link, useLocation } from "react-router-dom";
import { useContext } from "react";
import { ThemeContext } from "../Context/Theme";
import {
  FaHotel,
  FaHeart,
  FaInfoCircle,
  FaPhoneAlt,
  FaMoon,
  FaSun,
  FaHome,
} from "react-icons/fa";

export default function Header() {
  const { theme, changeTheme } = useContext(ThemeContext);
  const location = useLocation();

  const activeStyle = (path) => ({
    color: location.pathname === path ? "#3b82f6" : "#374151",
    fontWeight: location.pathname === path ? "700" : "500",
    textDecoration: "none",
    display: "flex",
    alignItems: "center",
    gap: "8px",
    transition: "0.3s",
    fontSize: "16px",
  });

  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 1000,
        backdropFilter: "blur(18px)",
        background: "rgba(255,255,255,0.9)",
        borderBottom: "1px solid #e5e7eb",
        boxShadow: "0 4px 20px rgba(0,0,0,0.05)",
      }}
    >
      <div
        style={{
          width: "92%",
          maxWidth: "1400px",
          margin: "0 auto",
          height: "78px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        {/* Logo */}

        <Link
          to="/"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            textDecoration: "none",
          }}
        >
          <div
            style={{
              width: "50px",
              height: "50px",
              borderRadius: "14px",
              background: "linear-gradient(135deg,#2563eb,#1d4ed8)",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              color: "white",
              fontSize: "22px",
            }}
          >
            <FaHotel />
          </div>

          <div>
            <h2
              style={{
                margin: 0,
                color: "#111827",
                fontSize: "24px",
                fontWeight: "700",
              }}
            >
              StayFinder
            </h2>

            <small
              style={{
                color: "#6b7280",
                fontSize: "13px",
              }}
            >
              Book Your Dream Stay
            </small>
          </div>
        </Link>

        {/* Navigation */}

        <nav
          style={{
            display: "flex",
            gap: "30px",
            alignItems: "center",
          }}
        >
          <Link to="/" style={activeStyle("/")}>
            <FaHome />
            Home
          </Link>

          <Link to="/wishlist" style={activeStyle("/wishlist")}>
            <FaHeart />
            Wishlist
          </Link>

          <Link to="/about" style={activeStyle("/about")}>
            <FaInfoCircle />
            About
          </Link>

          <Link to="/contact" style={activeStyle("/contact")}>
            <FaPhoneAlt />
            Contact
          </Link>

          <button
            onClick={changeTheme}
            style={{
              width: "46px",
              height: "46px",
              borderRadius: "50%",
              background: "linear-gradient(135deg,#2563eb,#1d4ed8)",
              color: "white",
              border: "none",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              cursor: "pointer",
              fontSize: "18px",
              transition: "0.3s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "scale(1.08)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "scale(1)";
            }}
          >
            {theme === "light" ? <FaMoon /> : <FaSun />}
          </button>
        </nav>
      </div>
    </header>
  );
}