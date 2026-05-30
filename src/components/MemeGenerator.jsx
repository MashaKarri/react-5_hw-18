import { useContext, useRef } from "react";
import { MemeContext } from "../context/MemeContext.jsx";
import MemeImage from "./MemeImage.jsx";
import MemeControls from "./MemeControls.jsx";

import { Wrapper, Title, Button } from "./MemeGenerator.styled.js";

export default function MemeGenerator() {
  const { memes, setCurrentMeme, setText } = useContext(MemeContext);

  const inputRef = useRef(null);

  const randomMeme = () => {
    if (!memes.length) return;

    const index = Math.floor(Math.random() * memes.length);
    setCurrentMeme(memes[index]);

    setText("");
    if (inputRef.current) {
      inputRef.current.value = "";
      inputRef.current.focus();
    }
  };

  return (
    <Wrapper>
      <Title>Meme Generator</Title>

      <Button onClick={randomMeme}>Новий мем</Button>

      <MemeImage />
      <MemeControls inputRef={inputRef} />
    </Wrapper>
  );
}
