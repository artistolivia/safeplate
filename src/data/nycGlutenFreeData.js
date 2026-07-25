// A curated set of real NYC gluten-free restaurants, compiled from public
// guides (mygfguide.com, findmeglutenfree.com, legalnomads.com,
// theinfatuation.com, shebuystravel.com, cozymeal.com) via web search. Used
// to enrich mock/dev mode with real restaurant names and plausible details
// instead of only generic placeholders — this is still illustrative sample
// data assembled from secondhand write-ups, not a live verified read of any
// restaurant's current menu, so treat specifics (kitchen protocols, exact
// dishes) as indicative rather than confirmed. menuUrl is each restaurant's
// real official site (confirmed via a dedicated search per restaurant, not
// guessed) — mockData.js uses it to fetch and render an actual menu PDF via
// src/menuPdf.js, same as web-search mode does.
export const NYC_GF_RESTAURANTS = [
  {
    name: 'Senza Gluten',
    neighborhood: 'Greenwich Village, Manhattan',
    menuUrl: 'https://senzaglutennyc.com/menu/',
    gfStatus: 'dedicated_menu',
    celiacVerdict: 'promising',
    verdictReason:
      "One of NYC's original 100% gluten-free Italian kitchens — guides describe cross-contamination risk as near-zero since nothing on the menu contains wheat.",
    gfOptions: [
      { name: 'Handmade Pasta', note: 'Made in-house with a gluten-free flour blend' },
      { name: 'Wood-Fired Pizza', note: 'Fully GF crust, GF kitchen' },
      { name: 'Tiramisu', note: 'Classic dessert, entirely GF' },
    ],
    kitchenNotes: 'Entire kitchen is gluten-free — no shared equipment with wheat-based cooking.',
    reviewFindings: [
      {
        finding:
          'Frequently listed as one of the safest full-Italian-menu options for celiac diners in the city.',
        tone: 'positive',
      },
      {
        finding: 'Guides highlight that every dish, including dessert, is naturally gluten-free.',
        tone: 'positive',
      },
    ],
    questionsToAsk: [
      'Is the kitchen still fully dedicated gluten-free at this location?',
      'Are any seasonal specials made with non-GF ingredients?',
    ],
  },
  {
    name: 'Senza Gluten by Jemiko',
    neighborhood: "Hell's Kitchen, Manhattan",
    menuUrl: 'https://senzaglutenbyjemiko.com/restaurant/',
    gfStatus: 'dedicated_menu',
    celiacVerdict: 'promising',
    verdictReason:
      "A separate 100% gluten-free Italian outpost of the Senza Gluten concept, open since 2018 in Hell's Kitchen.",
    gfOptions: [
      { name: 'Gnocchi', note: 'House-made, entirely GF' },
      { name: 'Risotto', note: 'Naturally GF' },
    ],
    kitchenNotes: 'Dedicated GF kitchen, same concept as the Greenwich Village original.',
    reviewFindings: [
      {
        finding: "Guides group it with the city's most trusted dedicated-GF Italian spots.",
        tone: 'positive',
      },
    ],
    questionsToAsk: ["Is this location's kitchen fully dedicated gluten-free like the original?"],
  },
  {
    name: 'Wild',
    neighborhood: 'West Village, Manhattan',
    menuUrl: 'https://wildrestaurantnyc.com/',
    gfStatus: 'dedicated_menu',
    celiacVerdict: 'promising',
    verdictReason:
      'A fully gluten-free restaurant — burgers, salads, pastas, ravioli, and pizza are all made without wheat.',
    gfOptions: [
      { name: 'Handmade GF Pizza', note: null },
      { name: 'Ravioli', note: 'House-made GF pasta' },
      { name: 'Burger', note: 'GF bun' },
    ],
    kitchenNotes: 'Kitchen is 100% gluten-free; no wheat products handled on site.',
    reviewFindings: [
      {
        finding:
          'Described in multiple guides as one of the few spots offering a full comfort-food menu with zero gluten.',
        tone: 'positive',
      },
    ],
    questionsToAsk: ['Are all locations (Manhattan and Brooklyn) fully dedicated GF?'],
  },
  {
    name: 'Modern Bread and Bagel',
    neighborhood: 'Upper West Side, Manhattan',
    menuUrl: 'https://www.modernbreadandbagel.com/menu',
    gfStatus: 'dedicated_menu',
    celiacVerdict: 'promising',
    verdictReason:
      "A 100% gluten-free bakery and restaurant founded after the owner's husband was diagnosed with celiac disease.",
    gfOptions: [
      { name: 'Bagels', note: 'Baked with a custom GF flour blend' },
      { name: 'Breakfast Sandwiches', note: null },
    ],
    kitchenNotes: 'Dedicated GF facility, including baking equipment.',
    reviewFindings: [
      {
        finding:
          'Repeatedly named among the highest-safety options for celiac travelers by multiple guides.',
        tone: 'positive',
      },
    ],
    questionsToAsk: ['Do you use any shared equipment for non-GF specialty items?'],
  },
  {
    name: 'Claro',
    neighborhood: 'Gowanus, Brooklyn',
    menuUrl: 'https://www.clarobk.com/',
    gfStatus: 'dedicated_menu',
    celiacVerdict: 'promising',
    verdictReason:
      'A Michelin-starred, fully gluten-free Oaxacan restaurant with in-house masa, moles, and cheeses.',
    gfOptions: [
      { name: 'Handmade Masa Dishes', note: 'Corn-based, naturally GF' },
      { name: 'Mole', note: 'Made in-house' },
    ],
    kitchenNotes: 'Entire menu and kitchen are gluten-free.',
    reviewFindings: [
      {
        finding:
          'Guides call out the in-house cheese and sausage program alongside its fully GF Mexican menu.',
        tone: 'positive',
      },
    ],
    questionsToAsk: ['Is there any cross-contact risk from the bar/tequila program?'],
  },
  {
    name: "Friedman's",
    neighborhood: 'Multiple locations, Manhattan',
    menuUrl: 'https://www.friedmansrestaurant.com/menus/',
    gfStatus: 'marked_items',
    celiacVerdict: 'promising',
    verdictReason:
      'American comfort-food chain founded by an owner with celiac disease — nearly the entire menu can be made gluten-free, with a dedicated fryer for GF items.',
    gfOptions: [
      { name: 'Pancakes', note: 'GF batter' },
      { name: 'Burger', note: 'GF bun available' },
      { name: 'Fried Chicken Sandwich', note: 'Cooked in a dedicated GF fryer' },
    ],
    kitchenNotes:
      'A dedicated fryer is used specifically for gluten-free items, and GF dishes are flagged when served.',
    reviewFindings: [
      {
        finding: "Consistently cited as one of NYC's most celiac-aware mainstream restaurants.",
        tone: 'positive',
      },
      {
        finding:
          'Staff are noted for flagging gluten-free plates clearly when they reach the table.',
        tone: 'positive',
      },
    ],
    questionsToAsk: [
      'Which specific location am I visiting, and does it have the dedicated GF fryer?',
      'Are shared prep surfaces cleaned between GF and regular orders?',
    ],
  },
  {
    name: 'Kesté Pizza & Vino',
    neighborhood: 'West Village, Manhattan',
    menuUrl: 'https://kestepizzeria.com/menu/',
    gfStatus: 'marked_items',
    celiacVerdict: 'promising',
    verdictReason:
      'Known for a dedicated gluten-free pizza kitchen setup, including separate pizza cutters for GF pies.',
    gfOptions: [
      {
        name: 'Gluten-Free Pizza',
        note: 'Made with separate equipment, including dedicated cutters',
      },
    ],
    kitchenNotes: 'Uses separate tools (like pizza cutters) for GF pizzas to reduce cross-contact.',
    reviewFindings: [
      {
        finding:
          'Reviewers highlight the fluffy GF crust as a standout compared to other GF pizza options in the city.',
        tone: 'positive',
      },
    ],
    questionsToAsk: [
      'Is the GF pizza baked in the same oven as regular pizzas?',
      'Are toppings kept separate for GF orders?',
    ],
  },
  {
    name: 'By The Way Bakery',
    neighborhood: 'Multiple locations, Manhattan',
    menuUrl: 'https://www.btwbakery.com/',
    gfStatus: 'dedicated_menu',
    celiacVerdict: 'promising',
    verdictReason:
      'Every item is gluten-free, dairy-free, and certified kosher — a fully dedicated bakery.',
    gfOptions: [
      { name: 'Cakes', note: 'Scratch-made, GF and dairy-free' },
      { name: 'Cookies', note: null },
    ],
    kitchenNotes: 'Fully dedicated GF and dairy-free facility.',
    reviewFindings: [
      {
        finding: "Named alongside the city's safest dedicated bakeries for celiac diners.",
        tone: 'positive',
      },
    ],
    questionsToAsk: ['Are all locations baked from the same dedicated facility?'],
  },
  {
    name: 'Tap NYC',
    neighborhood: 'Upper West Side & Lower East Side, Manhattan',
    menuUrl: 'https://www.eattap.co/',
    gfStatus: 'dedicated_menu',
    celiacVerdict: 'promising',
    verdictReason: 'A 100% gluten-free fast-casual spot serving naturally GF Brazilian dishes.',
    gfOptions: [
      { name: 'Açaí Bowl', note: 'Naturally GF' },
      { name: 'Tapioca Crepe', note: 'Naturally GF' },
      { name: 'Cheese Bread (Pão de Queijo)', note: 'Naturally GF' },
    ],
    kitchenNotes:
      'Entire menu is naturally gluten-free by design (Brazilian tapioca-based dishes).',
    reviewFindings: [
      {
        finding:
          'Praised as an easy, low-stress option since nothing on the menu contains gluten to begin with.',
        tone: 'positive',
      },
    ],
    questionsToAsk: [
      'Are any seasonal or limited-time items different from the core naturally-GF menu?',
    ],
  },
  {
    name: 'Bistango',
    neighborhood: 'Murray Hill, Manhattan',
    menuUrl: 'https://www.bistangokimberly.com/menus',
    gfStatus: 'dedicated_menu',
    celiacVerdict: 'promising',
    verdictReason:
      'Located at The Kimberly Hotel, described as very celiac-friendly with a dedicated gluten-free kitchen space.',
    gfOptions: [{ name: 'Full Menu (GF-Adaptable)', note: 'Most dishes can be made gluten-free' }],
    kitchenNotes: 'Has a separate, dedicated gluten-free kitchen space.',
    reviewFindings: [
      {
        finding:
          'Noted by celiac travel guides as a rare hotel-restaurant option with real GF kitchen separation.',
        tone: 'positive',
      },
    ],
    questionsToAsk: [
      'Which menu items come from the dedicated GF kitchen versus the main kitchen?',
    ],
  },
  {
    name: 'NoGlu',
    neighborhood: 'Upper East Side, Manhattan',
    menuUrl: 'https://www.noglu.nyc/',
    gfStatus: 'dedicated_menu',
    celiacVerdict: 'promising',
    verdictReason: "A dedicated gluten-free bakery a few minutes' walk from Central Park.",
    gfOptions: [
      { name: 'Pastries', note: 'Fully GF bakery' },
      { name: 'Bread', note: null },
    ],
    kitchenNotes: 'Dedicated GF bakery facility.',
    reviewFindings: [
      {
        finding: "Listed among the Upper East Side's few fully dedicated GF bakery options.",
        tone: 'positive',
      },
    ],
    questionsToAsk: ['Are any items baked off-site or shipped in from a shared facility?'],
  },
  {
    name: 'Posh Pop',
    neighborhood: 'Greenwich Village (Bleecker St), Manhattan',
    menuUrl: 'https://poshpopbakeshop.com/',
    gfStatus: 'dedicated_menu',
    celiacVerdict: 'promising',
    verdictReason: 'A 100% gluten-free bakery on Bleecker Street.',
    gfOptions: [{ name: 'Baked Goods', note: 'Entire bakery is GF' }],
    kitchenNotes: 'Fully dedicated GF bakery — no wheat products on site.',
    reviewFindings: [
      {
        finding: "Grouped with the city's dedicated GF bakery spots in multiple guides.",
        tone: 'positive',
      },
    ],
    questionsToAsk: ['Is the bakery equipment shared with any non-GF product line?'],
  },
  {
    name: 'Lilli and Loo',
    neighborhood: 'Chelsea & Upper East Side, Manhattan',
    menuUrl: 'https://lilliandloonyc.com/',
    gfStatus: 'marked_items',
    celiacVerdict: 'proceed_with_caution',
    verdictReason:
      "Offers a full gluten-free Chinese menu (dumplings, lo mein, more), but it's a mixed kitchen rather than fully dedicated.",
    gfOptions: [
      { name: 'GF Dumplings', note: null },
      { name: 'GF Lo Mein', note: null },
    ],
    kitchenNotes:
      'Kitchen prepares both GF and regular dishes; ask about shared woks/prep surfaces.',
    reviewFindings: [
      {
        finding:
          'Praised for having an unusually extensive GF Chinese-food menu compared to most options in the city.',
        tone: 'positive',
      },
      {
        finding:
          "As a mixed kitchen, some reviewers note it's still worth confirming prep practices for sauces.",
        tone: 'mixed',
      },
    ],
    questionsToAsk: [
      'Are GF dishes cooked in separate woks/pans from regular dishes?',
      'Are soy sauce and other sauces confirmed gluten-free?',
    ],
  },
  {
    name: 'Atla',
    neighborhood: 'Nolita, Manhattan',
    menuUrl: 'https://www.eatatla.com/',
    gfStatus: 'some_options',
    celiacVerdict: 'proceed_with_caution',
    verdictReason:
      'An all-day Mexican spot with several naturally gluten-free items, but not a dedicated GF kitchen.',
    gfOptions: [
      { name: 'Flax Seed Chilaquiles', note: 'Naturally GF' },
      { name: 'Potato Flautas', note: 'Naturally GF' },
    ],
    kitchenNotes: 'Not a dedicated GF facility — naturally GF items are made in a shared kitchen.',
    reviewFindings: [
      {
        finding:
          "Reviewers like the naturally gluten-free chilaquiles and flautas but note it's a shared kitchen overall.",
        tone: 'mixed',
      },
    ],
    questionsToAsk: [
      'Are the naturally GF items prepared away from wheat-containing dishes?',
      'Is the corn tortilla supply confirmed 100% corn (no wheat blend)?',
    ],
  },
  {
    name: 'Uzuki',
    neighborhood: 'Greenpoint, Brooklyn',
    menuUrl: 'https://www.uzuki-ny.com/',
    gfStatus: 'marked_items',
    celiacVerdict: 'promising',
    verdictReason:
      'Serves pure buckwheat (juwari) soba noodles and buckwheat-based snacks — naturally gluten-free when made without wheat blending.',
    gfOptions: [{ name: 'Pure Buckwheat Soba', note: '100% buckwheat, no wheat flour blend' }],
    kitchenNotes:
      'Specializes specifically in 100%-buckwheat soba, which avoids the wheat blending common in most soba shops.',
    reviewFindings: [
      {
        finding:
          "Called out specifically because most soba shops blend in wheat flour — this one doesn't.",
        tone: 'positive',
      },
    ],
    questionsToAsk: [
      'Is the buckwheat soba made in a separate area from any wheat-blended noodles?',
    ],
  },
  {
    name: 'Risotteria Melotti',
    neighborhood: 'East Village, Manhattan',
    menuUrl: 'https://www.risotteriamelottinyc.com/menu/',
    gfStatus: 'dedicated_menu',
    celiacVerdict: 'promising',
    verdictReason:
      'A 100% gluten-free restaurant built around risotto, rice-flour-fried calamari, and rice-based desserts.',
    gfOptions: [
      { name: 'Risotto', note: 'Naturally GF, extensive selection' },
      { name: 'Fried Calamari', note: 'Fried in rice flour' },
      { name: 'Rice-Sponge Tiramisu', note: null },
    ],
    kitchenNotes: 'Entire menu built around rice and GF ingredients — no wheat in the kitchen.',
    reviewFindings: [
      {
        finding:
          "Reviewers highlight the calamari and desserts as standouts that most GF diners assume aren't possible.",
        tone: 'positive',
      },
    ],
    questionsToAsk: ["Any items outside the printed menu that aren't gluten-free?"],
  },
  {
    name: 'Pastai',
    neighborhood: 'Chelsea, Manhattan',
    menuUrl: 'https://pastainyc.com/',
    gfStatus: 'some_options',
    celiacVerdict: 'proceed_with_caution',
    verdictReason:
      'An Italian spot that makes fresh pasta in-house and can substitute house-made GF pasta on most dishes, but shares a kitchen with wheat pasta.',
    gfOptions: [{ name: 'GF Pasta (any sauce)', note: 'House-made, substitutable on most dishes' }],
    kitchenNotes:
      'Same kitchen makes both wheat and GF pasta — worth asking about water/pan separation.',
    reviewFindings: [
      {
        finding:
          'Praised for offering GF versions of nearly the whole pasta menu, unusual for an Italian spot.',
        tone: 'positive',
      },
    ],
    questionsToAsk: [
      'Is GF pasta boiled in a separate pot of water from regular pasta?',
      'Are sauces made without any wheat-based thickeners?',
    ],
  },
  {
    name: 'Coqodaq',
    neighborhood: 'Flatiron, Manhattan',
    menuUrl: 'https://www.coqodaq.com/menus',
    gfStatus: 'some_options',
    celiacVerdict: 'proceed_with_caution',
    verdictReason:
      "Korean fried chicken restaurant frying its chicken in rice flour, making the chicken itself gluten-free — but it's not a fully dedicated GF kitchen.",
    gfOptions: [{ name: 'Fried Chicken (all 3 flavors)', note: 'Fried in rice flour' }],
    kitchenNotes:
      'Chicken is fried in rice flour, but the kitchen also handles non-GF sides and sauces.',
    reviewFindings: [
      {
        finding:
          'Reviewers are surprised the fried chicken is fully GF given how rare that is for the style.',
        tone: 'positive',
      },
    ],
    questionsToAsk: [
      'Is the fryer used exclusively for the rice-flour chicken, or shared with other fried items?',
      'Are the accompanying sauces gluten-free?',
    ],
  },
  {
    name: 'Rubirosa',
    neighborhood: 'Nolita, Manhattan',
    menuUrl: 'https://www.rubirosanyc.com/menu/pizza/',
    gfStatus: 'some_options',
    celiacVerdict: 'proceed_with_caution',
    verdictReason:
      'Known for a well-regarded gluten-free pizza option, though the rest of the menu and kitchen are not dedicated GF.',
    gfOptions: [{ name: 'Gluten-Free Pizza', note: null }],
    kitchenNotes:
      'Not a dedicated GF kitchen — pizza oven and prep area are shared with regular pies.',
    reviewFindings: [
      {
        finding: 'Frequently recommended specifically for its GF pizza crust quality.',
        tone: 'positive',
      },
    ],
    questionsToAsk: ['Is the GF pizza baked separately from regular pizzas in the same oven?'],
  },
  {
    name: 'PizzArte',
    neighborhood: 'Midtown (near Central Park South), Manhattan',
    menuUrl: 'https://www.pizzarteny.com/',
    gfStatus: 'some_options',
    celiacVerdict: 'proceed_with_caution',
    verdictReason:
      'A Neapolitan pizza restaurant offering a gluten-free pizza option, but without a dedicated GF kitchen.',
    gfOptions: [{ name: 'Neapolitan GF Pizza', note: null }],
    kitchenNotes: 'Shared kitchen with regular Neapolitan pizzas — ask about prep separation.',
    reviewFindings: [
      {
        finding: 'Listed in multiple guides as a solid GF pizza option close to Central Park.',
        tone: 'positive',
      },
    ],
    questionsToAsk: ['Is the GF pizza prepared on a separate surface from regular dough?'],
  },
];
