// Stock logic for the live demo. Plain functions, no React, no API calls.
// Every function returns a NEW state object and never changes the old one.

// The starting numbers for one size of one product (sample data).
export function initialState() {
  return { onHand: 12, reserved: 0, safety: 2, processedIds: [], log: [] };
}

// How many pieces the shops may still sell.
// "safety" is a small buffer we keep back, so we never sell stock we might not have.
export function sellable(state) {
  return Math.max(0, state.onHand - state.reserved - state.safety);
}

// Handle one order: order = { id, shop, qty }.
export function receiveOrder(state, order) {
  // Newest message goes first in the log.
  const addLog = (text) => [`${order.shop}, order ${order.id}: ${text}`, ...state.log];

  // 1. Quantity must be a whole number above 0 (so not 0, -5, 1.5, undefined or "2").
  //    Stock does not change and the id is not saved.
  if (!Number.isInteger(order.qty) || order.qty <= 0) {
    return { ...state, log: addLog("Wrong quantity, order refused") };
  }

  // 2. Same order id seen before? Then it is a duplicate message: ignore it.
  if (state.processedIds.includes(order.id)) {
    return { ...state, log: addLog("Order already counted, ignored") };
  }

  // 3. Not enough stock? Refuse it. The id is NOT saved, so it could be tried again later.
  if (order.qty > sellable(state)) {
    return { ...state, log: addLog("Not enough stock, order refused") };
  }

  // 4. Normal order: reserve the pieces and remember the id.
  return {
    ...state,
    reserved: state.reserved + order.qty,
    processedIds: [...state.processedIds, order.id],
    log: addLog("Reserved, all shops updated"),
  };
}
