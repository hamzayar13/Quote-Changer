import { useEffect, useState } from "react";

const API = "https://api.kanye.rest";
const CHANGE_EVERY_MS = 3000;

function App() {
  const [quote, setQuote] = useState("");
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    const fetchQuote = async () => {
      try {
        const response = await fetch(API, { signal: controller.signal });
        if (!response.ok) throw new Error(`Request failed (${response.status})`);
        const data = await response.json();
        setQuote(data.quote);
        setFailed(false);
      } catch {
        // Keep the last quote on screen and try again on the next tick.
        if (!controller.signal.aborted) setFailed(true);
      }
    };
    fetchQuote();
    const interval = setInterval(fetchQuote, CHANGE_EVERY_MS);
    return () => {
      clearInterval(interval);
      controller.abort();
    };
  }, []);

  return (
    <>
      <p>Quote: {quote || (failed ? "" : "Loading...")}</p>
      {failed && <p role="alert">Could not load a new quote. Trying again...</p>}
    </>
  );
}
export default App;
