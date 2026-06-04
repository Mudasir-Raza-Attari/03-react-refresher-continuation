import { useState } from "react";

const ThemeMode = () => {
  const [darkMode, setDarkMode] = useState(false);

  function toggleTheme() {
    setDarkMode(!darkMode);
    console.log(darkMode);
  }

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100px",
        width: "100px",
        border: "2px solid blue",
        borderRadius: "60%",
        backgroundColor: darkMode ? "#e0e0e0" : "#b0b0b0",
      }}
    >
      <button onClick={toggleTheme}>Color Mode</button>
    </div>
  );
};

export default ThemeMode;
