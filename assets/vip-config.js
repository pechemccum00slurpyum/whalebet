/* WhaleBet VIP programme: edit this file to change ranks, levels, rewards and perks. No rebuild needed.
   Names and wager thresholds (USD, lifetime) are from the "VIP Levels" draft document.
   The draft sets NO reward amounts: leave a value as '' and the site shows only a tick.
   Cashback is NOT in the draft. "Up to 30%" is the weekly cashback offer on whalebet.com - confirm it per rank. */
window.WB_VIP_CONFIG = {
  /* 10 ranks, 3 levels each. rewards: text shown to players for that rank, for example { rakeback: '5%' } */
  ranks: [
    { name: 'Fangtooth', levels: [0, 2500, 5000], rewards: { cashback: 'Up to 30%', rakeback: '', levelUp: '' } },
    { name: 'Viperfish', levels: [10000, 20000, 40000], rewards: { cashback: 'Up to 30%', rakeback: '', levelUp: '', weekly: '', monthly: '', daily: '' } },
    { name: 'Barracuda', levels: [60000, 100000, 200000], rewards: { cashback: 'Up to 30%', rakeback: '', levelUp: '', weekly: '', monthly: '', daily: '' } },
    { name: 'Razorfin', levels: [300000, 500000, 750000], rewards: { cashback: 'Up to 30%', rakeback: '', levelUp: '', weekly: '', monthly: '', daily: '' } },
    { name: 'Octopus', levels: [1250000, 2500000, 4000000], rewards: { cashback: 'Up to 30%', rakeback: '', levelUp: '', weekly: '', monthly: '', daily: '' } },
    { name: 'Mako', levels: [7500000, 12500000, 20000000], rewards: { cashback: 'Up to 30%', rakeback: '', levelUp: '', weekly: '', monthly: '', daily: '' } },
    { name: 'Megalodon', levels: [25000000, 40000000, 60000000], rewards: { cashback: 'Up to 30%', rakeback: '', levelUp: '', weekly: '', monthly: '', daily: '' } },
    { name: 'Kraken', levels: [75000000, 100000000, 200000000], rewards: { cashback: 'Up to 30%', rakeback: '', levelUp: '', weekly: '', monthly: '', daily: '' } },
    { name: 'Whale', levels: [400000000, 600000000, 1000000000], rewards: { cashback: 'Up to 30%', rakeback: '', levelUp: '', weekly: '', monthly: '', daily: '' } },
    { name: 'Leviathan', levels: [1500000000, 3000000000, 5000000000], rewards: { cashback: 'Up to 30%', rakeback: '', levelUp: '', weekly: '', monthly: '', daily: '' } }
  ],
  /* fromRank: the first rank (1-10) that gets the perk; it carries upward */
  perks: [
    { id: 'cashback', label: 'Weekly cashback', labelEs: 'Reembolso semanal', fromRank: 1 },
    { id: 'rakeback', label: 'Rakeback', labelEs: 'Rakeback', fromRank: 1 },
    { id: 'levelUp', label: 'Level-up reward', labelEs: 'Premio por subir', fromRank: 1 },
    { id: 'weekly', label: 'Weekly bonus', labelEs: 'Bono semanal', fromRank: 2 },
    { id: 'monthly', label: 'Monthly bonus', labelEs: 'Bono mensual', fromRank: 2 },
    { id: 'daily', label: 'Daily reload', labelEs: 'Recarga diaria', fromRank: 2 },
    { id: 'promos', label: 'VIP-only promotions', labelEs: 'Promociones solo VIP', fromRank: 5 }
  ]
};
