import { createContext, useState } from "react";

export let ThemeContext = createContext();

export default function ThemeProvider({ children }) {

    let [theme, setTheme] = useState("light");

    function changeTheme() {

        if (theme == "light") {

            setTheme("dark");

        }

        else {

            setTheme("light");

        }

    }

    return (

        <ThemeContext.Provider
            value={{
                theme,
                changeTheme
            }}
        >

            {children}

        </ThemeContext.Provider>

    );

}