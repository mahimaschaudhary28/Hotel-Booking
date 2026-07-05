import {
  FaHotel,
  FaFacebook,
  FaInstagram,
  FaTwitter,
  FaLinkedin,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer
      style={{
        marginTop: "80px",
        background: "#0f172a",
        color: "white",
      }}
    >
      <div
        style={{
          width: "92%",
          maxWidth: "1300px",
          margin: "auto",
          padding: "60px 0",
          display: "grid",
          gridTemplateColumns: "2fr 1fr 1fr 1.3fr",
          gap: "40px",
        }}
      >
        {/* Logo */}

        <div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "15px",
              marginBottom: "20px",
            }}
          >
            <div
              style={{
                width: "60px",
                height: "60px",
                background: "#2563eb",
                borderRadius: "16px",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                fontSize: "26px",
              }}
            >
              <FaHotel />
            </div>

            <div>
              <h2 style={{ margin: 0 }}>StayFinder</h2>
              <small style={{ color: "#94a3b8" }}>
                Book Your Dream Stay
              </small>
            </div>
          </div>

          <p
            style={{
              color: "#cbd5e1",
              lineHeight: "30px",
            }}
          >
            StayFinder helps travelers discover amazing hotels,
            resorts, villas, and apartments at the best prices
            with a fast and secure booking experience.
          </p>
        </div>

        {/* Quick Links */}

        <div>
          <h3 style={{ marginBottom: "20px" }}>Quick Links</h3>

          {[
            "Home",
            "Hotels",
            "Wishlist",
            "About",
            "Contact",
          ].map((item) => (
            <p
              key={item}
              style={{
                marginBottom: "12px",
                color: "#cbd5e1",
                cursor: "pointer",
              }}
            >
              {item}
            </p>
          ))}
        </div>

        {/* Services */}

        <div>
          <h3 style={{ marginBottom: "20px" }}>Services</h3>

          {[
            "Hotel Booking",
            "Luxury Resorts",
            "Travel Guide",
            "Vacation Packages",
            "Customer Support",
          ].map((item) => (
            <p
              key={item}
              style={{
                marginBottom: "12px",
                color: "#cbd5e1",
              }}
            >
              {item}
            </p>
          ))}
        </div>

        {/* Contact */}

        <div>
          <h3 style={{ marginBottom: "20px" }}>Contact</h3>

          <p
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              marginBottom: "15px",
              color: "#cbd5e1",
            }}
          >
            <FaMapMarkerAlt />
            New Delhi, India
          </p>

          <p
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              marginBottom: "15px",
              color: "#cbd5e1",
            }}
          >
            <FaPhoneAlt />
            +91 98765 43210
          </p>

          <p
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              marginBottom: "25px",
              color: "#cbd5e1",
            }}
          >
            <FaEnvelope />
            support@stayfinder.com
          </p>

          <div
            style={{
              display: "flex",
              gap: "15px",
            }}
          >
            {[FaFacebook, FaInstagram, FaTwitter, FaLinkedin].map(
              (Icon, index) => (
                <div
                  key={index}
                  style={{
                    width: "45px",
                    height: "45px",
                    borderRadius: "50%",
                    background: "#1e293b",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    cursor: "pointer",
                    fontSize: "18px",
                    transition: ".3s",
                  }}
                >
                  <Icon />
                </div>
              )
            )}
          </div>
        </div>
      </div>

      <div
        style={{
          borderTop: "1px solid #1e293b",
          textAlign: "center",
          padding: "22px",
          color: "#94a3b8",
        }}
      >
        © {new Date().getFullYear()} StayFinder. All Rights Reserved.
      </div>
    </footer>
  );
}