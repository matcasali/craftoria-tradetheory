// Craftoria + Trade Theory: the items in global.tradetheoryDisabledItems (startup_scripts/TradeTheory/DisabledItems.js)
// can't be crafted, placed or used, and EMI doesn't list them. Replication's matter values are off as well: no item has
// one.

ServerEvents.recipes(event => {
  // Matter values: Replication's own and any other mod's. MAX_RECIPE_DEPTH = 0 in config/replication/replication.toml
  // stops it from working out values from other recipes, so no item gets one.
  event.remove({ type: 'replication:matter_value' });

  global.tradetheoryDisabledItems.forEach(id => event.remove({ output: id }));
  // Applied Replicatics' recipes all make or take apart its matter cells (and the sky replica ingots for them)
  event.remove({ mod: 'apprep' });
});

RecipeViewerEvents.removeEntriesCompletely('item', event => {
  event.remove(global.tradetheoryDisabledItems);
});

const tradetheoryDisabled = new Set(global.tradetheoryDisabledItems);
const tradetheoryRefuse = (event, player) => {
  if (player) player.setStatusMessage(Text.red('Disabled in this pack'));
  event.cancel();
};

BlockEvents.placed(event => {
  if (tradetheoryDisabled.has(String(event.block.id))) tradetheoryRefuse(event, event.player);
});

BlockEvents.rightClicked(event => {
  if (tradetheoryDisabled.has(String(event.block.id)) || tradetheoryDisabled.has(String(event.item.id))) {
    tradetheoryRefuse(event, event.player);
  }
});

ItemEvents.rightClicked(event => {
  if (tradetheoryDisabled.has(String(event.item.id))) tradetheoryRefuse(event, event.player);
});
