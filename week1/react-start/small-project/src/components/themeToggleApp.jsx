import { useState } from "react";
import "../index.css"
export function ThemeToggleApp(){
    const [isDarkMode,setIsDarkMode]=useState(false);
    const themeValue=isDarkMode?"Light":"dark";

    function handleDark(){
        setIsDarkMode(!isDarkMode);
    }


    return(
        <>
        <div style={{backgroundColor: isDarkMode ? "black" : "white",
    color: isDarkMode ? "white" : "black",
    height: "100vh",
    padding: "20px"}}>
        <button style={{backgroundColor: isDarkMode ? "black" : "white",
    color: isDarkMode ? "white" : "black"   }}onClick={handleDark}>{themeValue}</button>
        </div>
        </>
    )
}