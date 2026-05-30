export async function fetchMemes() {
  const response = await fetch("https://api.imgflip.com/get_memes");
  const data = await response.json();

  if (!data.success) {
    throw new Error("Failed to fetch memes");
  }

  return data.data.memes;
}
