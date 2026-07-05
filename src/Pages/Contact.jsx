import {
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaClock,
  FaFacebook,
  FaInstagram,
  FaTwitter,
  FaPaperPlane,
} from "react-icons/fa";

export default function Contact() {
  return (
    <div
      style={{
        width: "92%",
        maxWidth: "1300px",
        margin: "40px auto 70px",
      }}
    >
      {/* Hero */}

      <div
        style={{
          background: "linear-gradient(135deg,#2563eb,#1d4ed8)",
          color: "white",
          borderRadius: "25px",
          padding: "60px 40px",
          textAlign: "center",
          marginBottom: "40px",
          boxShadow: "0 15px 35px rgba(37,99,235,.25)",
        }}
      >
        <h1
          style={{
            fontSize: "46px",
            marginBottom: "15px",
          }}
        >
          Contact Us
        </h1>

        <p
          style={{
            maxWidth: "700px",
            margin: "auto",
            fontSize: "18px",
            lineHeight: "32px",
          }}
        >
          We'd love to hear from you. Whether you have questions,
          feedback, or need help with your booking, our team is
          always ready to assist.
        </p>
      </div>

      {/* Main Layout */}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1.3fr",
          gap: "35px",
        }}
      >
        {/* Left */}

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "20px",
          }}
        >
          {[
            {
              icon: <FaMapMarkerAlt />,
              title: "Office",
              value: "New Delhi, India",
              color: "#2563eb",
            },
            {
              icon: <FaPhoneAlt />,
              title: "Phone",
              value: "+91 98765 43210",
              color: "#16a34a",
            },
            {
              icon: <FaEnvelope />,
              title: "Email",
              value: "support@stayfinder.com",
              color: "#ef4444",
            },
            {
              icon: <FaClock />,
              title: "Working Hours",
              value: "Mon - Sat : 9 AM - 8 PM",
              color: "#f59e0b",
            },
          ].map((item, index) => (
            <div
              key={index}
              style={{
                background: "white",
                borderRadius: "18px",
                padding: "22px",
                display: "flex",
                alignItems: "center",
                gap: "18px",
                boxShadow: "0 10px 25px rgba(0,0,0,.08)",
              }}
            >
              <div
                style={{
                  width: "60px",
                  height: "60px",
                  borderRadius: "16px",
                  background: `${item.color}15`,
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  color: item.color,
                  fontSize: "24px",
                }}
              >
                {item.icon}
              </div>

              <div>
                <h3
                  style={{
                    marginBottom: "6px",
                    color: "#111827",
                  }}
                >
                  {item.title}
                </h3>

                <p
                  style={{
                    color: "#6b7280",
                  }}
                >
                  {item.value}
                </p>
              </div>
            </div>
          ))}

          {/* Social */}

          <div
            style={{
              background: "white",
              borderRadius: "18px",
              padding: "25px",
              boxShadow: "0 10px 25px rgba(0,0,0,.08)",
            }}
          >
            <h3
              style={{
                marginBottom: "20px",
              }}
            >
              Follow Us
            </h3>

            <div
              style={{
                display: "flex",
                gap: "15px",
              }}
            >
              {[FaFacebook, FaInstagram, FaTwitter].map(
                (Icon, index) => (
                  <div
                    key={index}
                    style={{
                      width: "50px",
                      height: "50px",
                      borderRadius: "50%",
                      background: "#2563eb",
                      color: "white",
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      fontSize: "20px",
                      cursor: "pointer",
                    }}
                  >
                    <Icon />
                  </div>
                )
              )}
            </div>
          </div>
        </div>

        {/* Right */}

        <div
          style={{
            background: "white",
            borderRadius: "20px",
            padding: "35px",
            boxShadow: "0 12px 30px rgba(0,0,0,.08)",
          }}
        >
          <h2
            style={{
              marginBottom: "25px",
            }}
          >
            Send Us a Message
          </h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "20px",
              marginBottom: "20px",
            }}
          >
            <input
              type="text"
              placeholder="Your Name"
              style={inputStyle}
            />

            <input
              type="email"
              placeholder="Email Address"
              style={inputStyle}
            />
          </div>

          <input
            type="text"
            placeholder="Subject"
            style={{
              ...inputStyle,
              marginBottom: "20px",
            }}
          />

          <textarea
            rows="7"
            placeholder="Write your message..."
            style={{
              ...inputStyle,
              resize: "none",
              marginBottom: "25px",
            }}
          />

          <button
            style={{
              width: "100%",
              padding: "16px",
              border: "none",
              borderRadius: "12px",
              background: "#2563eb",
              color: "white",
              fontSize: "17px",
              fontWeight: "600",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              gap: "12px",
              cursor: "pointer",
            }}
          >
            <FaPaperPlane />
            Send Message
          </button>
        </div>
      </div>

      {/* Map */}

      <div
        style={{
          marginTop: "45px",
          background: "white",
          borderRadius: "20px",
          overflow: "hidden",
          boxShadow: "0 12px 30px rgba(0,0,0,.08)",
        }}
      >
        <iframe
          title="map"
          src="https://maps.google.com/maps?q=New%20Delhi&t=&z=11&ie=UTF8&iwloc=&output=embed"
          width="100%"
          height="380"
          style={{
            border: "0",
          }}
          loading="lazy"
        ></iframe>
      </div>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "15px",
  border: "1px solid #d1d5db",
  borderRadius: "12px",
  fontSize: "16px",
  outline: "none",
  boxSizing: "border-box",
};