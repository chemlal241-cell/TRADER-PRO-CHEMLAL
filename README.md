# TRADER PRO CHEMLAL — V1

A multilingual (English, Arabic, French, Spanish) XAU/USD analysis dashboard.

## Included
- Password gate backed by server-side environment variables and signed HttpOnly session cookie.
- Responsive dark/metallic-gold dashboard.
- XAUS spot quote panel with explicit freshness handling.
- Historical XAU/USD OHLC candle loader using XAUS `/api/v1/chart` (5m, 15m, 1h).
- Candle validation (OHLC integrity, minimum history, duplicate removal, last-forming-candle exclusion and stale-data rejection).
- Deterministic EMA 20/50, RSI 14, MACD 12/26/9 and ATR 14 calculations.
- Multi-timeframe directional bias display. Qualified BUY/SELL candidates can be shown for manual review only after technical, quote-freshness and risk-level gates pass; the strategy remains statistically unvalidated.
- Risk Lab, browser-local Trade Journal, manual Risk Checklist and user-entered R-multiple statistics calculator.

## Deploy
1. Import this repository into Vercel.
2. In Vercel → Project → Settings → Environment Variables, set `APP_PASSWORD` and `SESSION_SECRET` (at least 32 random characters).
3. Redeploy after environment changes.

## Candle data source
The candle engine requests:
- `https://xaus.com/api/v1/chart?symbol=xau&range=5d&interval=5m`
- `https://xaus.com/api/v1/chart?symbol=xau&range=1mo&interval=15m`
- `https://xaus.com/api/v1/chart?symbol=xau&range=3mo&interval=1h`

XAUS documents this as a multi-asset OHLCV endpoint backed by a Yahoo Finance proxy. Treat it as a reference XAU/USD series, not the exact quote or execution price of a particular broker. The browser must be able to reach the public endpoint. If any timeframe is missing, invalid or stale, the analysis returns WAIT.

## Important limitations
- The directional bias is a technical summary, not a probability or proven trading edge.
- BUY/SELL trade ideas are informational and unvalidated. The dashboard may surface a candidate for the user to review manually when technical filters, quote freshness, entry distance, directional levels and spread checks pass. This is not evidence of a profitable strategy.
- XAU/USD spot has no single consolidated exchange volume; volume values must not be treated as authoritative market-wide volume.
- No broker connection or order execution is included.
- The chart image analyzer and AI assistant are not connected to an AI model.
- News and economic-calendar feeds are not connected.
- The position-size calculator is an estimate; verify contract size, tick value, account currency and broker lot rules.
- Trade Journal data remains in the current browser and is not synced.

## Next validation milestone
Implement a reproducible candle-based strategy backtest with no look-ahead bias, separated training/validation windows, conservative same-bar stop/target handling, spread/slippage assumptions, and metrics (trade count, win rate, expectancy, profit factor, max drawdown). Only enable BUY/SELL if the out-of-sample test passes explicit minimum criteria; otherwise keep WAIT.


## Advanced strategy matrix
The Live Signals candle engine also calculates rule-based observations from validated closed OHLC candles:
- Market structure: swing HH/HL, LH/LL, BOS and CHoCH candidates.
- Smart Money Concepts: potential order blocks, three-candle fair-value gaps, equal highs/lows, liquidity sweeps, premium/discount and Fibonacci retracement zones.
- Indicators: EMA 9/21/50/200, RSI, MACD, ATR, ADX, SuperTrend approximation, Ichimoku levels, Stochastic and Bollinger Bands.
- Context: candlestick pattern candidates, RSI divergence candidates, London/New York session clock, and VWAP only when usable volume is present.
- Candidate Entry/SL/TP levels are informational only and gated by confluence plus live quote/risk checks. A qualifying candidate can be surfaced as an unvalidated manual-review idea; it is not a proven trading edge.
- DXY and live economic news are not connected; users must independently verify CPI, NFP and FOMC risk. Chart patterns such as triangles, wedges, flags and head-and-shoulders still require visual confirmation.


## Investing.com news integration
- A serverless `/api/news` endpoint aggregates Investing.com RSS feeds for commodities, forex, economy and economic indicators. No API key is required for these RSS sources.
- The Live Signals overview displays up to 24 recent headlines, filterable by category, with links opening the original Investing.com article.
- The panel refreshes every five minutes while the dashboard is open and refreshes when the tab becomes visible again. Vercel caches the endpoint response for five minutes.
- RSS availability and publication times depend on Investing.com. This is a news feed, not the official real-time economic calendar; the calendar remains a separate external link. Headlines do not generate BUY/SELL signals.


## Expanded strategy confluence engine
- Combines the original candle indicators with market structure, BOS/CHoCH, liquidity sweeps, OB/S&D, FVG, Premium/Discount, chronological Fibonacci retracements and 1.272/1.618 extensions, S/R flips, round levels, candlestick patterns, EMA/SuperTrend/ADX/Ichimoku, RSI/MACD/Stochastic, Bollinger Bands, VWAP/volume when supplied, divergence and trading sessions.
- Adds a stricter 14-factor directional confluence count, ADX context, VWAP control, Bollinger outer-band stretch and a dedicated sweep/reclaim + CHoCH confirmation row. Candidate plans require minimum confluence and structure confirmation; qualifying candidates are eligible for manual review after the publication safety gate passes. Statistical performance remains unvalidated.
- Investing.com headlines are acknowledged as linked in the news panel, but they are not an automated event-risk filter. The economic calendar and live DXY series remain unconnected. Chart patterns such as H&S, triangles, wedges and flags still require visual confirmation.
- Fibonacci levels are displayed only when the latest confirmed pivots form a chronological swing leg; otherwise the engine reports insufficient swing structure.


## Strategy Library
- The Strategies tab includes 19 structured XAU/USD playbook templates grouped into Smart Money Concepts, trend/indicators, price action, and sessions/news.
- Each template includes its method, confirmation conditions, invalidation condition and typical timeframes, with a status label indicating calculated observations, manual chart checks, conditional volume requirements or unavailable integrations.
- The catalogue covers BOS/CHoCH, liquidity sweeps, order blocks/supply-demand, FVG, Premium/Discount, Fibonacci OTE/extensions, S/R flips and round numbers, EMA stack, SuperTrend/ADX, Ichimoku, RSI/MACD/Stochastic, Bollinger Bands, VWAP/volume, candlesticks, divergence, trendlines/channels, chart patterns, London/New York sessions, Investing.com headlines, economic-calendar and DXY context.
- This is a reference playbook, not an automated execution system. Patterns requiring visual confirmation remain manual; the economic calendar and live DXY series are not connected. No strategy card creates a live BUY/SELL signal.


## Signal publication safety gate
- The SMC/multi-strategy engine may calculate a technical candidate for analysis, but the dashboard publishes WAIT unless both independent out-of-sample backtesting and forward paper validation are explicitly passed.
- The dashboard may present a BUY/SELL candidate for manual review when the technical engine and publication safety gate pass. Every candidate is labelled statistically unvalidated; no broker orders are sent.
- Before any future enablement, the gate also checks quote freshness, entry distance, ATR validity, directional SL/TP ordering and bid/ask spread when available.
- Strategy confluence is a count/score of aligned rules, not a calibrated probability of winning.
