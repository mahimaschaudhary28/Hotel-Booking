import { Routes, Route } from "react-router-dom";
import Header from "./Components/Header";
import Home from "./Pages/Home";
import Detail from "./Pages/Detail";
import Wishlist from "./Pages/Wishlist";
import About from "./Pages/About";
import Contact from "./Pages/Contact";
import NotFound from "./Pages/NotFound";
import ThemeProvider from "./Context/Theme";

export default function Routing() {

    return (

        <ThemeProvider>

            <Header />

            <Routes>

                <Route path="/" element={<Home />} />
                <Route path="/detail/:id" element={<Detail />} />
                <Route path="/wishlist" element={<Wishlist />} />
                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="*" element={<NotFound />} />

            </Routes>

        </ThemeProvider>

    );

}