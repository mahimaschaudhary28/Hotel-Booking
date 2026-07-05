import {
  FaHotel,
  FaUsers,
  FaGlobe,
  FaAward,
  FaCheckCircle,
} from "react-icons/fa";

export default function About() {
  const stats = [
    {
      icon: <FaHotel />,
      value: "500+",
      title: "Luxury Hotels",
      color: "#2563eb",
    },
    {
      icon: <FaUsers />,
      value: "25K+",
      title: "Happy Customers",
      color: "#16a34a",
    },
    {
      icon: <FaGlobe />,
      value: "50+",
      title: "Destinations",
      color: "#f59e0b",
    },
    {
      icon: <FaAward />,
      value: "4.9★",
      title: "Average Rating",
      color: "#ef4444",
    },
  ];

  const features = [
    "Luxury Hotels at Affordable Prices",
    "Fast & Secure Booking",
    "24/7 Customer Support",
    "Verified Hotel Listings",
    "Free Cancellation on Selected Hotels",
    "Best Price Guarantee",
  ];

  return (
    <div
      style={{
        width: "92%",
        maxWidth: "1300px",
        margin: "40px auto",
      }}
    >
      {/* Hero */}

      <div
        style={{
          background:
            "linear-gradient(135deg,#2563eb,#1d4ed8)",
          borderRadius: "25px",
          padding: "70px 40px",
          textAlign: "center",
          color: "white",
          marginBottom: "50px",
          boxShadow: "0 15px 35px rgba(37,99,235,.25)",
        }}
      >
        <h1
          style={{
            fontSize: "48px",
            marginBottom: "20px",
          }}
        >
          About StayFinder
        </h1>

        <p
          style={{
            maxWidth: "800px",
            margin: "auto",
            fontSize: "18px",
            lineHeight: "34px",
          }}
        >
          StayFinder helps travelers discover the best hotels,
          resorts, villas, and apartments with an easy booking
          experience. Our mission is to make every trip memorable,
          affordable, and hassle-free.
        </p>
      </div>

      {/* Story */}

      <div
        style={{
          display: "flex",
          gap: "40px",
          alignItems: "center",
          flexWrap: "wrap",
          marginBottom: "60px",
        }}
      >
        <img
          src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=900"
          alt="Hotel"
          style={{
            width: "500px",
            borderRadius: "20px",
            boxShadow: "0 12px 30px rgba(0,0,0,.12)",
          }}
        />

        <div
          style={{
            flex: 1,
            minWidth: "300px",
          }}
        >
          <h2
            style={{
              fontSize: "34px",
              marginBottom: "20px",
              color: "#111827",
            }}
          >
            Our Story
          </h2>

          <p
            style={{
              color: "#4b5563",
              lineHeight: "34px",
              fontSize: "17px",
            }}
          >
            We believe booking a hotel should be simple,
            transparent, and enjoyable. Whether you're planning
            a family vacation, a business trip, or a romantic
            getaway, StayFinder helps you compare hotels,
            discover amazing destinations, and book with
            confidence.
          </p>
        </div>
      </div>

      {/* Statistics */}

      <h2
        style={{
          textAlign: "center",
          marginBottom: "35px",
          fontSize: "36px",
        }}
      >
        Our Achievements
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit,minmax(230px,1fr))",
          gap: "25px",
          marginBottom: "60px",
        }}
      >
        {stats.map((item, index) => (
          <div
            key={index}
            style={{
              background: "white",
              borderRadius: "20px",
              padding: "35px",
              textAlign: "center",
              boxShadow: "0 12px 30px rgba(0,0,0,.08)",
            }}
          >
            <div
              style={{
                width: "70px",
                height: "70px",
                margin: "auto",
                borderRadius: "18px",
                background: `${item.color}15`,
                color: item.color,
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                fontSize: "30px",
                marginBottom: "20px",
              }}
            >
              {item.icon}
            </div>

            <h2
              style={{
                color: item.color,
                marginBottom: "10px",
              }}
            >
              {item.value}
            </h2>

            <p
              style={{
                color: "#6b7280",
              }}
            >
              {item.title}
            </p>
          </div>
        ))}
      </div>

      {/* Why Choose Us */}

      <div
        style={{
          background: "white",
          borderRadius: "20px",
          padding: "45px",
          boxShadow: "0 12px 30px rgba(0,0,0,.08)",
          marginBottom: "60px",
        }}
      >
        <h2
          style={{
            textAlign: "center",
            marginBottom: "35px",
          }}
        >
          Why Choose StayFinder?
        </h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit,minmax(300px,1fr))",
            gap: "20px",
          }}
        >
          {features.map((feature, index) => (
            <div
              key={index}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "15px",
                background: "#f8fafc",
                padding: "18px",
                borderRadius: "14px",
              }}
            >
              <FaCheckCircle
                style={{
                  color: "#16a34a",
                  fontSize: "20px",
                }}
              />

              <span
                style={{
                  fontWeight: "500",
                }}
              >
                {feature}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Footer Quote */}

      <div
        style={{
          background:
            "linear-gradient(135deg,#1e293b,#0f172a)",
          color: "white",
          padding: "45px",
          borderRadius: "20px",
          textAlign: "center",
          marginBottom: "40px",
        }}
      >
        <h2
          style={{
            marginBottom: "20px",
          }}
        >
          Travel Better With StayFinder
        </h2>

        <p
          style={{
            maxWidth: "750px",
            margin: "auto",
            lineHeight: "34px",
            opacity: ".9",
          }}
        >
          Discover incredible destinations, compare hotels,
          and book your dream stay in just a few clicks.
          Your perfect journey starts here.
        </p>
      </div>
    </div>
  );
}