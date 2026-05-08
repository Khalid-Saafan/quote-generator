const quoteUrl = "https://quoteslate.vercel.app/api/quotes/random";

export async function getQuote() {
  const res = await fetch(`${quoteUrl}?minLength=40&maxLength=80`);
  if (!res.ok) throw new Error("Fetch error: Unable to fetch data");
  const data = await res.json();
  return data;
}

export async function getRandomQuotes() {
  const response = await fetch(`${quoteUrl}?count=5`);
  if (!response.ok) throw new Error("Fetch error: Unable to fetch data");
  const data = await response.json();
  return data;
}
