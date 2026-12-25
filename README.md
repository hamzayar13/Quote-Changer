# Quote Changer

Shows a new quote every three seconds.

## Run it

```bash
git clone https://github.com/hamzayar13/Quote-Changer.git
cd Quote-Changer
npm install
npm run dev
```

Vite prints the local address, usually http://localhost:5173. `npm run build` makes a production build and `npm run lint` checks the code.

## How it works

- Quotes come from the free [kanye.rest](https://kanye.rest) API.
- One `useEffect` starts the timer and cleans it up, and cancels a request that is still running.
- If a request fails, the last quote stays on screen and the app tries again on the next tick.
