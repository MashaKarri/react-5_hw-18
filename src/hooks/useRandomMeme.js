import { useCallback } from "react";

export function useRandomMeme(memes, setCurrentMeme, setText, inputRef) {
  return useCallback(() => {
    if (!memes || memes.length === 0) return;

    const index = Math.floor(Math.random() * memes.length);

    setCurrentMeme(memes[index]);
    setText("");

    if (inputRef?.current) {
      inputRef.current.value = "";
      inputRef.current.focus();
    }
  }, [memes, setCurrentMeme, setText, inputRef]);
}
