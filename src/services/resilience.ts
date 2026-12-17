import type { Division, Env } from '../types';
import { jsonSuccess } from '../response';

export interface PreviewFallbackProduct {
  id: number;
  slug: string;
  sku: string;
  name: string;
  division: Division;
  category: string;
  filterTag: 'Edible' | 'Aromatic';
  price: number;
  pricePaise: number;
  volume: string;
  notes: string;
  description: string;
  longDescription: string;
  origin: string;
  extraction: string;
  ritual: string;
  badge: string;
  stockQuantity: number;
  maxOrderQuantity: number;
  isActive: boolean;
  image: string;
  images: string[];
}

/**
 * Read-only preview fallback catalogue used ONLY when the live PostgreSQL
 * database is unconfigured or temporarily unreachable AND no stale edge-cached
 * live response is available.
 *
 * SECURITY RULE:
 * Never used for checkout, stock reservation, or order creation — `POST /api/v1/orders`
 * always queries authoritative PostgreSQL rows and fails closed on DB outage.
 */
export const PREVIEW_FALLBACK_CATALOGUE: PreviewFallbackProduct[] = [
  {
    id: 1,
    slug: 'exile',
    sku: 'MG-EXILE-100',
    name: 'Exile',
    division: 'ATMOSPHERE',
    category: 'Extrait de Parfum • 34%',
    filterTag: 'Aromatic',
    price: 245,
    pricePaise: 24500,
    volume: '100ml',
    notes: 'Sacred Mysore Sandalwood | Himalayan White Tea, Silver Frankincense & Lotus Root',
    description:
      'Stillness amidst empire—creamy aged Mysore sandalwood, steamed silver-needle white tea, and meditative temple frankincense.',
    longDescription:
      'Conceived as an oasis of absolute composure for the gentleman of affairs, Exile opens with cool Himalayan white tea and dew-kissed lotus before settling into forty-year aged Mysore sandalwood, Somalian silver frankincense, and dry cashmere musk.',
    origin: 'Mayfair & Himalayan Foothills',
    extraction: '34% Extrait • Sandalwood Heart Maceration',
    ritual: 'Mist once over the collar bone and wrists at dawn to anchor the mind in sovereign stillness.',
    badge: 'Zenith Reserve',
    stockQuantity: 0,
    maxOrderQuantity: 5,
    isActive: true,
    image: '',
    images: []
  },
  {
    id: 2,
    slug: 'josian',
    sku: 'MG-JOSIAN-100',
    name: 'Josian',
    division: 'TABLE',
    category: 'Pure Parfum • 38%',
    filterTag: 'Edible',
    price: 290,
    pricePaise: 29000,
    volume: '100ml',
    notes: 'Royal Assam Agarwood | 18-Year Speyside Malt, English Bridle Leather & Ambergris',
    description:
      'Commanding, ceremonial, and unmistakably regal—vintage single malt and hand-stitched saddle leather wrapped around dark agarwood.',
    longDescription:
      'Composed in homage to the wood-panelled state rooms of Whitehall and St. James’s, Josian unites wild-harvested Assam agarwood with 18-year Speyside single malt, supple English bridle leather, and maritime grey ambergris.',
    origin: 'St. James’s, London',
    extraction: '38% Pure Parfum • 120-Day Oak Cask',
    ritual:
      'Apply to the collar bone and inside the lapel of a bespoke wool overcoat thirty minutes before formal evening engagements.',
    badge: 'Crown Allocation',
    stockQuantity: 0,
    maxOrderQuantity: 5,
    isActive: true,
    image: '',
    images: []
  },
  {
    id: 3,
    slug: 'arrundel',
    sku: 'MG-ARRUNDEL-100',
    name: 'Arrundel',
    division: 'TABLE',
    category: 'Extrait de Parfum • 36%',
    filterTag: 'Edible',
    price: 265,
    pricePaise: 26500,
    volume: '100ml',
    notes: 'Crimson Damask Rose & Saffron | Dark Cacao, Red Amber, Vanilla Absolute & Oud',
    description:
      'Intoxicating nocturnal magnetism—spiced Kashmiri saffron and dark roasted cacao entwined with velvet crimson rose and warm skin musk.',
    longDescription:
      'An opulent after-hours elixir designed for candlelit intimacy, Arrundel weaves fiery Kashmiri saffron threads and crushed cardamom into a heart of nocturnal Damask rose absolute, bitter Peruvian cacao, and molten red amber.',
    origin: 'Knightsbridge, London & Kashmir',
    extraction: '36% Extrait • Warm Resin Enfleurage',
    ritual: 'Anoint pulse points at the throat and wrists prior to late-evening rendezvous.',
    badge: 'Nocturnal Desire',
    stockQuantity: 0,
    maxOrderQuantity: 5,
    isActive: true,
    image: '',
    images: []
  },
  {
    id: 4,
    slug: 'reckoning',
    sku: 'MG-RECKONING-100',
    name: 'Reckoning',
    division: 'ATMOSPHERE',
    category: 'Eau de Parfum Intense • 28%',
    filterTag: 'Aromatic',
    price: 220,
    pricePaise: 22000,
    volume: '100ml',
    notes: 'Scottish Highland Peat & Sea Salt | Driftwood, Crushed Juniper, Vetiver & Rain',
    description:
      'Untamed coastlines and windswept moors—bracing Atlantic sea spray, wild juniper berry, and smoky Highland birch tar.',
    longDescription:
      'For the gentleman drawn to uncharted horizons, Reckoning captures the raw poetry of the Scottish Hebrides with Atlantic sea salt, crushed juniper, charred driftwood, Highland peat, and deep Haitian vetiver root.',
    origin: 'Scottish Hebrides & Mayfair',
    extraction: '28% EDP Intense • Smoked Timber Ageing',
    ritual: 'Spray generously across throat and tweed or wax-cotton outerwear before stepping into the elements.',
    badge: 'Expedition Folio',
    stockQuantity: 0,
    maxOrderQuantity: 5,
    isActive: true,
    image: '',
    images: []
  },
  {
    id: 5,
    slug: 'heir',
    sku: 'MG-HEIR-100',
    name: 'Heir',
    division: 'ATMOSPHERE',
    category: 'Eau de Parfum Intense • 30%',
    filterTag: 'Aromatic',
    price: 235,
    pricePaise: 23500,
    volume: '100ml',
    notes: 'Florentine Orris Butter & Black Ink | Virgin Cedar Shavings, Bergamot & Papyrus',
    description:
      'The architect’s study at midnight—crisp Calabrian bergamot, dry cedarwood shavings, antique parchment, and metallic fountain ink.',
    longDescription:
      'Dedicated to polymaths, visionaries, and master craftsmen, Heir blends Calabrian bergamot and black pepper with aged Florentine iris butter, Virginia cedarwood, smoked papyrus reed, and a mineral ink accord.',
    origin: 'Savile Row, London',
    extraction: '30% EDP Intense • Cold Orris Tincture',
    ritual: 'Mist onto French cuffs and collar bone before entering the studio or boardroom.',
    badge: 'Atelier Signature',
    stockQuantity: 0,
    maxOrderQuantity: 5,
    isActive: true,
    image: '',
    images: []
  },
  {
    id: 6,
    slug: 'wyrm',
    sku: 'MG-WYRM-100',
    name: 'Wyrm',
    division: 'TABLE',
    category: 'Extrait de Parfum • 35%',
    filterTag: 'Edible',
    price: 275,
    pricePaise: 27500,
    volume: '100ml',
    notes: 'Black Orchid & Night-Blooming Jasmine | Forbidden Plum, Smoked Benzoin & Patchouli',
    description:
      'Mysterious, spellbinding, and velvet-draped—dark liqueur-soaked plum and nocturnal jasmine over smoky Siam benzoin.',
    longDescription:
      'A silhouette of pure fascination in a smoke-filled Mayfair salon, Wyrm opens with dark mirabelle plum and night-blooming jasmine before surrendering to black velvet orchid, aged Indonesian patchouli leaf, and resinous Siam benzoin.',
    origin: 'Mayfair, London & Grasse',
    extraction: '35% Extrait • Subterranean Amphora Curing',
    ritual: 'One measured mist at the nape of the neck and across evening silk or velvet lapels.',
    badge: 'Velvet Alchemy',
    stockQuantity: 0,
    maxOrderQuantity: 5,
    isActive: true,
    image: '',
    images: []
  }
];

export const DEFAULT_SITE_CONTENT_FALLBACK = {
  heroBanner: 'Cherished Beyond Time.',
  heroTitle: 'MORTGLAY',
  heroSubtitle: 'Haute Parfumerie & Bespoke Olfactory Creations.',
  manifestoTitle: 'Where British Sartorial Heritage Meets Haute Parfumerie',
  manifestoP1:
    'Mortglay was founded on the conviction that a gentleman’s fragrance should carry the same quiet authority as a bespoke Savile Row overcoat.',
  manifestoP2:
    'Every flacon is a private heirloom—cherished beyond time, evolving on skin from crisp morning tailoring to wood-panelled midnight chambers.',
  degraded: true
};

/**
 * Safely returns Cloudflare's `caches.default` when running in the Workers runtime,
 * or `null` in Node/Vitest environments where the Cache API does not exist.
 */
function getEdgeCache(): Cache | null {
  try {
    const cacheStorage = (globalThis as unknown as { caches?: { default?: Cache } }).caches;
    return cacheStorage?.default ?? null;
  } catch {
    return null;
  }
}

export async function readEdgeCachedResponse(cacheKeyUrl: string): Promise<Response | null> {
  const cache = getEdgeCache();
  if (!cache) return null;
  try {
    const match = await cache.match(new Request(cacheKeyUrl, { method: 'GET' }));
    return match ?? null;
  } catch {
    return null;
  }
}

export async function writeEdgeCachedResponse(
  cacheKeyUrl: string,
  response: Response,
  ctx?: ExecutionContext
): Promise<void> {
  const cache = getEdgeCache();
  if (!cache) return;
  try {
    const clone = response.clone();
    const putPromise = cache.put(new Request(cacheKeyUrl, { method: 'GET' }), clone);
    if (ctx && typeof ctx.waitUntil === 'function') {
      ctx.waitUntil(putPromise);
    } else {
      await putPromise;
    }
  } catch {
    // Non-fatal: cache write failure must never fail the response
  }
}

export function buildDegradedProductsResponse(
  env: Env,
  requestOrigin: string | null,
  options: { division?: Division; page: number; limit: number }
): Response {
  const filtered = options.division
    ? PREVIEW_FALLBACK_CATALOGUE.filter((p) => p.division === options.division)
    : PREVIEW_FALLBACK_CATALOGUE;

  const safeLimit = Math.min(Math.max(1, options.limit || 24), 50);
  const safePage = Math.max(1, options.page || 1);
  const start = (safePage - 1) * safeLimit;
  const pageItems = filtered.slice(start, start + safeLimit);

  return jsonSuccess(pageItems, env, {
    meta: {
      total: filtered.length,
      page: safePage,
      limit: safeLimit,
      degraded: true,
      source: 'preview-fallback'
    },
    cacheControl: 'public, max-age=30, stale-while-revalidate=60',
    requestOrigin,
    headers: {
      'X-Mortglay-Catalogue-Mode': 'degraded-fallback'
    }
  });
}
