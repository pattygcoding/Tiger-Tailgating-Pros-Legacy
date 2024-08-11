"use client";

import React, { useEffect, useState } from "react";
import { WiMoonAltWaningCrescent4 } from "react-icons/wi";

const getInitialTheme = () => {
    if (typeof window === "undefined") return "dark";
    return localStorage.getItem("theme") || "dark";
};

const DarkLightMode = () => {
    const [theme, settheme] = useState(getInitialTheme);
    const themetoggle = () => {
        settheme(theme === "dark" ? "light" : "dark");
    };
    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);
    }, [theme]);
    return (
        <div className="nav_ac" onClick={themetoggle}>
            <WiMoonAltWaningCrescent4 />
        </div>
    );
};

export default DarkLightMode;
