import { useRef, useState } from "react";
import { initialState, sellable, receiveOrder } from "../lib/stock.mjs";

const SHOPS = ["Website", "TikTok Shop", "Shopee"];

// A fresh demo: starting stock, and no successful order yet.
const freshDemo = () => ({ stock: initialState(), lastOrder: null });

// Live stock demo. Runs only in the browser with sample numbers; it never calls an API.
// The first render is the same on the server and in the browser: no random values,
// and order ids are only created when a button is clicked.
export default function StockDemo() {
  // stock and lastOrder live in ONE state object, so they always change together.
  const [demo, setDemo] = useState(freshDemo);
  // Counter for order ids. It never goes back to 0, not even after "Start again",
  // so a new order can never get an old id and look like a duplicate.
  const nextId = useRef(1);

  const { stock, lastOrder } = demo;
  const canSell = sellable(stock);

  function order(shop) {
    // The id is made here, in the click handler, not inside the state updater.
    const newOrder = { id: `#${nextId.current}`, shop, qty: 1 };
    nextId.current += 1;
    // Functional update: React gives us the latest state, so fast double clicks both count.
    setDemo((d) => {
      const next = receiveOrder(d.stock, newOrder);
      const reserved = next.processedIds.includes(newOrder.id);
      // Only remember the order if it was reserved.
      return { stock: next, lastOrder: reserved ? newOrder : d.lastOrder };
    });
  }

  function sendAgain() {
    // Send the last reserved order again: same id, so it is ignored.
    setDemo((d) => (d.lastOrder ? { ...d, stock: receiveOrder(d.stock, d.lastOrder) } : d));
  }

  function startAgain() {
    setDemo(freshDemo());
  }

  // The number flashes when it changes (key makes React redraw it).
  // No flash on the first load, because the log is still empty then.
  const flash = stock.log.length > 0 ? "stock-flash" : "";

  return (
    <div>
      <ul className="grid md:grid-cols-3 gap-5">
        {SHOPS.map((shop) => (
          <li key={shop} className="bg-gray-800 rounded-xl p-6 text-center">
            <h3 className="text-xl font-semibold text-white">{shop}</h3>
            <p className="mt-3 text-gray-400">Can sell</p>
            <p key={canSell} className={`text-5xl font-bold text-cyan-400 rounded-lg ${flash}`}>{canSell}</p>
            <button type="button" onClick={() => order(shop)} className="btn-primary mt-5 w-full">Order 1 piece</button>
          </li>
        ))}
      </ul>

      <p className="mt-6 text-center text-lg text-white">
        {stock.onHand} on hand − {stock.reserved} reserved − {stock.safety} safety = <strong className="text-cyan-300">{canSell} can sell</strong>
      </p>

      <div className="mt-6 flex flex-wrap gap-4 justify-center">
        <button type="button" onClick={sendAgain} disabled={!lastOrder} className="btn-outline disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-transparent">
          Send the last order again
        </button>
        <button type="button" onClick={startAgain} className="btn-outline">Start again</button>
      </div>

      {/* Screen readers read new log lines aloud. Newest first, 6 lines max. */}
      <div aria-live="polite" className="mt-8 max-w-2xl mx-auto bg-gray-800 rounded-xl p-5 min-h-[8rem]">
        <h3 className="font-semibold text-white">Log</h3>
        {stock.log.length === 0 ? (
          <p className="mt-2 text-gray-400">Click “Order 1 piece” to start.</p>
        ) : (
          <ol className="mt-2 space-y-1">
            {stock.log.slice(0, 6).map((line, i) => (
              <li key={stock.log.length - i} className="break-words">{line}</li>
            ))}
          </ol>
        )}
      </div>
      <p className="mt-4 text-center text-gray-400 text-base">Demo with sample numbers.</p>
    </div>
  );
}
