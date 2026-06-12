import { useContext, useRef } from "react";
import { useRandomMeme } from "../hooks/useRandomMeme.js";
import { MemeContext } from "../context/MemeContext.jsx";
import MemeImage from "./MemeImage.jsx";
import MemeControls from "./MemeControls.jsx";

import { Wrapper, Title, Button } from "./MemeGenerator.styled.js";

export default function MemeGenerator() {
  const { memes, setCurrentMeme, setText } = useContext(MemeContext);

  const inputRef = useRef(null);

  const randomMeme = useRandomMeme(memes, setCurrentMeme, setText, inputRef);

  return (
    <Wrapper>
      <Title>Meme Generator</Title>

      <Button onClick={randomMeme}>Новий мем</Button>

      <MemeImage />
      <MemeControls inputRef={inputRef} />
    </Wrapper>
  );
}
