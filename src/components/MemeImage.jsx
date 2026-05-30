import { useContext } from "react";
import { MemeContext } from "../context/MemeContext.jsx";

import { ImageWrapper, Img, Text } from "./MemeImage.styled.js";

export default function MemeImage() {
  const { currentMeme, text, textColor, textSize } = useContext(MemeContext);

  if (!currentMeme) return null;

  return (
    <ImageWrapper>
      <Img src={currentMeme.url} alt="meme" />

      <Text style={{ color: textColor, fontSize: `${textSize}px` }}>
        {text}
      </Text>
    </ImageWrapper>
  );
}
