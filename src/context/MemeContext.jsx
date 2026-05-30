import { createContext, useEffect, useState } from "react";
import { fetchMemes } from "../services/api.js";

export const MemeContext = createContext();

export function MemeProvider({ children }) {
  const [memes, setMemes] = useState([]);
  const [currentMeme, setCurrentMeme] = useState(null);
  const [text, setText] = useState("");
  const [textColor, setTextColor] = useState("#ffffff");
  const [textSize, setTextSize] = useState(24);

  useEffect(() => {
    async function load() {
      const data = await fetchMemes();
      setMemes(data);
      const randomIndex = Math.floor(Math.random() * data.length);
      setCurrentMeme(data[randomIndex]);
    }
    load();
  }, []);

  return (
    <MemeContext.Provider
      value={{
        memes,
        currentMeme,
        setCurrentMeme,
        text,
        setText,
        textColor,
        setTextColor,
        textSize,
        setTextSize,
      }}
    >
      {children}
    </MemeContext.Provider>
  );
}
