import { useEffect, useState } from "react";

function App() {
  const [quote, setQuote] = useState("");
  const fetchQuote = () => {
    console.log("First time render");
    debugger;
    fetch("https://api.kanye.rest")
      .then((res) => res.json())
      .then((data) => setQuote(data.quote));
  };
  useEffect(() => {
    debugger;
    fetchQuote();
    const interval = setInterval(fetchQuote, 3000);
    debugger;
    return () => clearInterval(interval);
  }, []);
  return (
    <>
      <p>Quote: {quote}</p>
    </>
  );
}
export default App;
