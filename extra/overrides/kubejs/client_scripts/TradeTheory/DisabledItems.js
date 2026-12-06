// Craftoria + Trade Theory: the items in global.tradetheoryDisabledItems (startup_scripts/TradeTheory/
// DisabledItems.js), on the client: a tooltip line on copies players already have, and right-clicks cancelled here too
// (the server refuses them anyway), so food such as the Everlasting Beef doesn't even start the eating animation.
ItemEvents.modifyTooltips(event => {
  event.add(global.tradetheoryDisabledItems, Text.red('Disabled in this pack'));
});

const tradetheoryDisabled = new Set(global.tradetheoryDisabledItems);

ItemEvents.rightClicked(event => {
  if (tradetheoryDisabled.has(String(event.item.id))) event.cancel();
});
