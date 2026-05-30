import { useContext } from "react";
import { MemeContext } from "../context/MemeContext.jsx";

import { Wrapper, Input, Button, Label } from "./MemeControls.styled.js";

export default function MemeControls({ inputRef }) {
  const { setText, textColor, setTextColor, textSize, setTextSize } =
    useContext(MemeContext);

  const handleChange = (e) => {
    setText(e.target.value);
  };

  const clear = () => {
    setText("");
    if (inputRef.current) {
      inputRef.current.value = "";
      inputRef.current.focus();
    }
  };

  return (
    <Wrapper>
      <div>
        <Input ref={inputRef} onChange={handleChange} placeholder="Текст..." />
        <Button onClick={clear}>Очистити</Button>
      </div>

      <Label>
        Колір:
        <input
          type="color"
          value={textColor}
          onChange={(e) => setTextColor(e.target.value)}
        />
      </Label>

      <Label>
        Розмір:
        <input
          type="range"
          min="12"
          max="60"
          value={textSize}
          onChange={(e) => setTextSize(e.target.value)}
        />
      </Label>
    </Wrapper>
  );
}
