import { Link } from "react-router-dom";

export default function NotFound() {

    return (

        <div
            style={{
                textAlign: "center",
                marginTop: "80px"
            }}
        >

            <h1>404</h1>

            <h2>Page Not Found</h2>

            <Link
                to="/"
                style={{
                    textDecoration: "none",
                    color: "darkred",
                    fontSize: "20px"
                }}
            >
                Go to Home
            </Link>

        </div>

    );

}