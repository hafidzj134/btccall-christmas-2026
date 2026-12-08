// Christmas Day Bitcoin Call entry for make.fun.
// Writes one short, reasoned BTC outlook to /output/entry.txt.
//
// Deterministic: no clock, no randomness, no network, no input files.
// The text is fixed at authoring time; the price level in it was checked
// once against CoinGecko during the build (BTC near $47,000 on 8 Dec 2026,
// fetched 01:27 UTC) and is dated in the text itself.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `Bitcoin trades near $47,000 on 8 December (CoinGecko), 60% below its October peak near $126,000. Three drivers decide the Christmas Day close. ETF flows: US spot ETFs took in tens of billions in 2024-25 and are the marginal buyer; net inflows lift price, sustained outflows cap it. Supply: the April 2024 halving cut issuance to 3.125 BTC per block, but long-term holders have sold into every rally since September. Liquidity: thin holiday trading and the December Fed meeting set the risk tone. My read: flows stabilise, the Fed holds, and the oversold market bounces. Call: Bitcoin closes Christmas Day 2026 at $49,000, most likely between $43,000 and $55,000. Confidence: 55%. Wrong if ETF outflows top $1bn in a week or the Fed turns hawkish.`;

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
