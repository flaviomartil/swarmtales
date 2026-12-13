---
id: market/briefing
variables: cash, fee, symbols, bars
---
A market is open. You start with {{cash}} in cash and trade paper shares of {{symbols}}: one bar of prices is posted per step, {{bars}} bars in all. buy and sell fill whole shares at the price of the current bar, with a fee of {{fee}} basis points; you cannot sell what you do not hold or spend more than your cash. When the feed ends, your cash and shares are valued at the last bar and compared with buying all symbols in equal parts at the first bar and holding them.
