// 50 real restaurants participating in NYC Restaurant Week Summer 2026
// (July 20 – Aug 16, 2026; $30/$45/$60 prix-fixe tiers). The restaurant list
// itself was compiled from press coverage of the event: Time Out New York
// ("21 Best Menus For NYC Restaurant Week Summer 2026"), Forbes, the
// Downtown Alliance, and East Side Feed.
//
// Gluten-free specifics for each restaurant were then researched
// individually — one search per restaurant against celiac/GF review sites
// (findmeglutenfree.com, Yelp, Tripadvisor) and each restaurant's own
// listed menu, looking specifically for real, sourced information about
// GF menus, marked items, kitchen practices, and diner-reported
// experiences. This is NOT a live-verified read of any current menu —
// treat it as a starting point, same as the rest of mock mode, and always
// confirm with the restaurant directly. Where no restaurant-specific GF
// information turned up after checking, the entry honestly stays
// gfStatus: "unclear" / celiacVerdict: "unknown" rather than guessing.
//
// A recurring caveat across almost every entry below: none of these are
// dedicated gluten-free kitchens (except Maison Passerelle, whose entire
// menu is GF/dairy-free by design). "Marked items" and positive reviews
// still mean a shared kitchen — ask about cross-contact every time.
//
// If a name here also appears in nycGlutenFreeData.js (e.g. the Korean
// fried chicken spot Time Out spelled "Coqadoq" is the same restaurant as
// "Coqodaq" there), it's intentionally omitted from this file — the GF-
// verified entry takes priority instead of creating a conflicting duplicate.
//
// Second research pass (same date): the entries that came back with no GF
// info at all were re-checked specifically against findmeglutenfree.com,
// since it's a celiac-run, celiac-focused directory distinct from general
// review sites. Three (Le Rock, Ma.dé, Anassa Taverna) had a real listing
// there and got a reviewFindings entry as a result. The other eleven still
// had nothing restaurant-specific there either — including two false-name
// matches (Markette ≠ "Market Table"; Wayan ≠ "Wayla") that were discarded
// rather than misattributed. Those eleven stay exactly as noInfoFound left
// them; re-stating "still nothing" eleven times below would be noise, not
// signal.

function noInfoFound(
  name,
  neighborhood,
  cuisine,
  priceDetail,
  extraNote,
  menuUrl,
  category,
  extraFindings,
) {
  return {
    name,
    neighborhood,
    menuUrl: menuUrl || null,
    category,
    gfStatus: 'unclear',
    celiacVerdict: 'unknown',
    verdictReason: `Participating in NYC Restaurant Week Summer 2026 (${cuisine} — ${priceDetail}). No gluten-free-specific information was found after checking review sites (including findmeglutenfree.com) and the restaurant's own menu.${extraNote ? ` ${extraNote}` : ''} Ask about GF options when booking.`,
    gfOptions: [],
    kitchenNotes: null,
    reviewFindings: extraFindings || [],
    questionsToAsk: [
      'Do you have any gluten-free menu options?',
      'Can the kitchen accommodate a celiac-safe meal?',
    ],
  };
}

export const NYC_RESTAURANT_WEEK_RESTAURANTS = [
  // ============================================================
  // Flatiron / Gramercy / Midtown
  // ============================================================

  {
    name: "La Tete d'Or",
    neighborhood: 'Flatiron, Manhattan',
    menuUrl: 'https://www.latetedorbydaniel.com/our-menu/dinner',
    category: 'Flatiron / Gramercy / Midtown',
    gfStatus: 'marked_items',
    celiacVerdict: 'proceed_with_caution',
    verdictReason:
      'Participating in NYC Restaurant Week Summer 2026 (French Steakhouse — $60 lunch, Black Angus filet mignon). No dedicated GF menu, but this Daniel Boulud steakhouse reportedly offers gluten-free steak and bread on request, with staff described as informed and accommodating. Not a dedicated GF kitchen — confirm cross-contact precautions.',
    gfOptions: [
      { name: 'Steak', note: 'Gluten-free preparation available on request' },
      { name: 'Gluten-free bread', note: 'Available on request' },
    ],
    kitchenNotes:
      'Not a dedicated gluten-free kitchen; ask staff specifically about cross-contamination precautions.',
    reviewFindings: [
      {
        finding:
          'Reviews describe staff as very informed and amenable regarding gluten-free and celiac requests.',
        tone: 'positive',
      },
    ],
    questionsToAsk: [
      'Can the kitchen confirm which cuts and sauces are gluten-free?',
      'Are shared surfaces used when preparing the gluten-free steak?',
    ],
  },
  {
    name: 'The Dining Room at Gramercy Tavern',
    neighborhood: 'Flatiron, Manhattan',
    menuUrl: 'https://www.gramercytavern.com/dining-room-menu/',
    category: 'Flatiron / Gramercy / Midtown',
    gfStatus: 'marked_items',
    celiacVerdict: 'proceed_with_caution',
    verdictReason:
      "Participating in NYC Restaurant Week Summer 2026 (American — $60 lunch/brunch, five desserts including peach upside-down cake). No dedicated GF menu, but the restaurant reportedly offers gluten-free bread, cake, and steak, with staff confirming each course is GF when it's served. Real caution: gluten-free bread is reportedly baked in the same oven as regular bread.",
    gfOptions: [
      { name: 'Gluten-free bread', note: null },
      { name: 'Gluten-free cake', note: 'Dessert option' },
      { name: 'Steak', note: 'Naturally gluten-free' },
    ],
    kitchenNotes:
      'Gluten-free bread is reportedly baked in the same oven as regular bread — a real cross-contact risk worth asking about.',
    reviewFindings: [
      {
        finding:
          'Staff reportedly understand the difference between gluten sensitivity and celiac disease, and confirm each course is gluten-free at the table.',
        tone: 'positive',
      },
    ],
    questionsToAsk: [
      'Is the gluten-free bread baked separately from regular bread that day?',
      'Can the kitchen confirm cross-contact precautions specifically for celiac guests?',
    ],
  },
  noInfoFound(
    'Le Rock',
    'Midtown West, Manhattan',
    'French Brasserie',
    '$45 lunch / $60 dinner, seasonal agnolotti with sungold tomatoes',
    null,
    'https://www.lerocknyc.com/menu/dinner/',
    'Flatiron / Gramercy / Midtown',
    [
      {
        finding:
          "Has a findmeglutenfree.com listing, but no detailed celiac reviews posted there yet — confirms it's on the community's radar without confirming anything about safety.",
        tone: 'mixed',
      },
    ],
  ),
  {
    name: 'The Bar Room at The Modern',
    neighborhood: 'Midtown, Manhattan',
    menuUrl: 'https://www.themodernnyc.com/menu/dinner-the-bar-room/',
    category: 'Flatiron / Gramercy / Midtown',
    gfStatus: 'marked_items',
    celiacVerdict: 'proceed_with_caution',
    verdictReason:
      'Participating in NYC Restaurant Week Summer 2026 (Fine Dining — $45–$60, wagyu steak tartare and crispy potatoes). No dedicated GF menu, but diners with celiac disease have reported that most of the menu — including a gluten-free pasta — could be accommodated.',
    gfOptions: [{ name: 'Gluten-free pasta', note: 'Reported available for celiac diners' }],
    kitchenNotes: null,
    reviewFindings: [
      {
        finding:
          'Diners with celiac disease have reported that most of the menu could be accommodated for gluten-free dining, including a GF pasta option.',
        tone: 'positive',
      },
    ],
    questionsToAsk: [
      'Which specific dishes can be adapted to gluten-free?',
      'Is the GF pasta prepared separately from regular pasta?',
    ],
  },
  noInfoFound(
    'Atoboy',
    'Flatiron, Manhattan',
    'Korean',
    '$60 dinner, sujeonggwa granita with lychee yogurt and burrata',
    'This is a shared-plate prix-fixe format built around Korean cuisine, which often relies on soy sauce and other fermented ingredients that can contain wheat — worth confirming before your dishes are chosen.',
    'https://www.atoboynyc.com/',
    'Flatiron / Gramercy / Midtown',
  ),
  {
    name: 'Hawksmoor',
    neighborhood: 'Gramercy, Manhattan',
    menuUrl: 'https://thehawksmoor.com/us/locations/new-york/food/dinner-menu/',
    category: 'Flatiron / Gramercy / Midtown',
    gfStatus: 'marked_items',
    celiacVerdict: 'proceed_with_caution',
    verdictReason:
      'Participating in NYC Restaurant Week Summer 2026 (British Steakhouse — $60 lunch, charcoal-roasted scallops and sticky toffee pudding). No dedicated GF menu, but gluten-free dessert is available and reviews describe staff as sensitive to gluten allergies.',
    gfOptions: [{ name: 'Dessert', note: 'Gluten-free option available' }],
    kitchenNotes:
      'Cannot guarantee the absence of other allergens; staff ask about dietary requirements at the table.',
    reviewFindings: [
      {
        finding:
          'One reviewer said their server wrote down their cross-contamination concerns and they did not get sick.',
        tone: 'positive',
      },
      {
        finding:
          'Staff are described as sensitive to gluten allergies, which made diners feel comfortable with the menu.',
        tone: 'positive',
      },
    ],
    questionsToAsk: [
      'Can staff write down and relay cross-contamination concerns to the kitchen?',
      'Which cuts of steak are prepared without shared marinades or seasonings?',
    ],
  },
  noInfoFound(
    'Markette',
    'Chelsea, Manhattan',
    'Modern European (Caribbean influences)',
    '$60 dinner, salt cod fritters with habanero aioli',
    null,
    'https://www.marketterestaurant.com/menus/',
    'Flatiron / Gramercy / Midtown',
  ),
  {
    name: 'Le Pavillon',
    neighborhood: 'Midtown, Manhattan',
    menuUrl: 'https://www.lepavillonnyc.com/our-menu/dinner',
    category: 'Flatiron / Gramercy / Midtown',
    gfStatus: 'marked_items',
    celiacVerdict: 'proceed_with_caution',
    verdictReason:
      'Participating in NYC Restaurant Week Summer 2026 (French — $60 lunch, profiteroles or cookie plate for dessert). No dedicated GF menu, but this Michelin-starred seafood-forward restaurant is reported to offer gluten-free options with staff ready to help guests choose.',
    gfOptions: [],
    kitchenNotes: null,
    reviewFindings: [
      {
        finding:
          'One diner said gluten-free options were introduced very professionally by the server.',
        tone: 'positive',
      },
      {
        finding:
          'Another reviewer noted the restaurant was very accommodating to a gluten-free pescatarian guest.',
        tone: 'positive',
      },
    ],
    questionsToAsk: [
      'Which seafood-forward dishes are naturally gluten-free?',
      'Can the kitchen confirm cross-contact precautions for celiac guests?',
    ],
  },
  noInfoFound(
    'Bar Mercer',
    'SoHo, Manhattan',
    'American Tavern',
    '$45–$60, salmon tartare or crispy Long Island fluke',
    null,
    'https://www.barmercer.com/',
    'Flatiron / Gramercy / Midtown',
  ),
  {
    name: 'Hav & Mar',
    neighborhood: 'Chelsea, Manhattan',
    menuUrl: 'https://www.havandmar.com/menus/',
    category: 'Flatiron / Gramercy / Midtown',
    gfStatus: 'marked_items',
    celiacVerdict: 'proceed_with_caution',
    verdictReason:
      "Participating in NYC Restaurant Week Summer 2026 (Ethiopian-Swedish — $60 dinner, berbere-cured salmon). Chef Marcus Samuelsson's seafood house is reported to have quite a number of gluten-free options, with staff proactively discussing cross-contamination and shared fryer use.",
    gfOptions: [],
    kitchenNotes:
      'Staff reportedly proactively discuss cross-contamination and shared fryer use; the executive chef has a personal peanut allergy and the kitchen is described as allergen-aware.',
    reviewFindings: [
      {
        finding:
          'Staff are reported to know what went into shared fryers and where dishes were prepared when asked about allergens.',
        tone: 'positive',
      },
    ],
    questionsToAsk: [
      'Which seafood dishes are fried in a shared fryer versus prepared separately?',
      'Can the kitchen confirm which sides are gluten-free?',
    ],
  },
  {
    name: 'Bar Primi Penn District',
    neighborhood: 'Midtown, Manhattan',
    menuUrl: 'https://www.barprimi.com/penn-district-menus/',
    category: 'Flatiron / Gramercy / Midtown',
    gfStatus: 'marked_items',
    celiacVerdict: 'proceed_with_caution',
    verdictReason:
      'Participating in NYC Restaurant Week Summer 2026 (Italian — $30 2-course lunch, fusilli giganti with pesto). Offers gluten-free pizza and pasta; one celiac diner reported the kitchen adapted all pastas to GF using separate water after emailing ahead.',
    gfOptions: [
      { name: 'Gluten-free pizza', note: null },
      { name: 'Gluten-free pasta', note: 'Cooked in separate water on request' },
    ],
    kitchenNotes:
      'Reported to prepare GF pasta in its own pot of water on request; fried appetizers use separate fryers, though oil splash between fryers is a noted risk.',
    reviewFindings: [
      {
        finding:
          'One diner emailed ahead and was told the kitchen takes celiac precautions, adapting pastas to GF and using separate water.',
        tone: 'positive',
      },
      {
        finding:
          'Staff reportedly advised avoiding fried appetizers even with separate fryers, since oil can still splash between them.',
        tone: 'mixed',
      },
    ],
    questionsToAsk: [
      'Can the kitchen confirm the GF pasta is boiled in dedicated water every time?',
      'Which fried appetizers should be avoided due to oil-splash risk?',
    ],
  },

  // ============================================================
  // Village / Chelsea / SoHo / LES / Nolita / East Village
  // ============================================================

  noInfoFound(
    'The Noortwyck',
    'West Village, Manhattan',
    'Contemporary Bistro',
    '$45 weekend brunch / $60 dinner, dry-aged cheeseburger with horseradish aioli',
    'The kitchen makes its pasta and bread in-house, so ask specifically about cross-contamination protocols.',
    'https://www.thenoortwyck.com/menu/dinner/',
    'Village / Chelsea / SoHo / LES',
  ),
  {
    name: 'Kubeh',
    neighborhood: 'Greenwich Village, Manhattan',
    menuUrl: 'https://www.eatkubeh.com/',
    category: 'Village / Chelsea / SoHo / LES',
    gfStatus: 'marked_items',
    celiacVerdict: 'proceed_with_caution',
    verdictReason:
      'Participating in NYC Restaurant Week Summer 2026 (Middle Eastern — $45 dinner/brunch, mezze spreads with labneh and shirazi salad). Almost the entire menu can be made gluten-free and GF items are marked, with a gluten-free pita made in-house.',
    gfOptions: [
      {
        name: 'Gluten-free pita',
        note: 'Made with tapioca starch, soy oil, soy meal, potato starch, and xanthan gum',
      },
      { name: 'Steak', note: 'Naturally gluten-free' },
      { name: 'Dessert', note: 'Gluten-free option available' },
    ],
    kitchenNotes:
      "Nearly the whole menu can be made GF and items are marked, except the kubeh dumpling itself and the warm cauliflower. Staff are described as educated about celiac, but note it's a small kitchen and can't promise zero cross-contact.",
    reviewFindings: [
      {
        finding:
          'Management and waitstaff are described as educated about celiac and generally follow precautions.',
        tone: 'positive',
      },
      {
        finding:
          "Staff reportedly warn they can't guarantee zero cross-contact because it's a small kitchen.",
        tone: 'mixed',
      },
    ],
    questionsToAsk: [
      "Which menu items besides the kubeh dumpling and warm cauliflower can't be made GF?",
      'How does the small kitchen handle separation between GF and regular orders?',
    ],
  },
  noInfoFound(
    'Arvine',
    'West Village, Manhattan',
    'European-inspired Modern American',
    '$60 3-course dinner, grass-fed bison tartare and squid ink pappardelle',
    null,
    'https://www.arvine.com/menu/',
    'Village / Chelsea / SoHo / LES',
  ),
  {
    name: 'Dhamaka',
    neighborhood: 'Lower East Side, Manhattan',
    menuUrl: 'https://www.dhamaka.nyc/',
    category: 'Village / Chelsea / SoHo / LES',
    gfStatus: 'marked_items',
    celiacVerdict: 'promising',
    verdictReason:
      'Participating in NYC Restaurant Week Summer 2026 (Indian — $60 3-course dinner, tangri kebab and dhungar gosht stew). Reportedly has a gluten-free menu and a dedicated gluten-free fryer, with only one dish (cooked in coconut sealed with bread) unable to be made celiac-friendly.',
    gfOptions: [],
    kitchenNotes:
      'Reportedly has a dedicated gluten-free fryer and knowledgeable staff. Only one dish, cooked in coconut sealed with bread, reportedly cannot be made celiac-friendly.',
    reviewFindings: [
      {
        finding:
          "The restaurant's gluten-free options and ability to handle celiac requests have reportedly improved significantly in recent months.",
        tone: 'positive',
      },
    ],
    questionsToAsk: [
      "Which dish uses the coconut-and-bread seal that can't be made celiac-safe?",
      'Is the dedicated GF fryer used exclusively for gluten-free orders?',
    ],
  },
  noInfoFound(
    'Naks',
    'East Village, Manhattan',
    'Filipino',
    '$60 3-course dinner, kare kare (beef cheeks in peanut stew)',
    null,
    'https://www.naks.nyc/',
    'Village / Chelsea / SoHo / LES',
  ),
  {
    name: 'Wayan',
    neighborhood: 'Nolita, Manhattan',
    menuUrl: 'https://www.wayan-restaurants.com/new-york/menus/dinner',
    category: 'Village / Chelsea / SoHo / LES',
    gfStatus: 'none_found',
    celiacVerdict: 'risky',
    verdictReason:
      'Participating in NYC Restaurant Week Summer 2026 (French-Indonesian — $30 lunch / $60 dinner, shrimp noodles and Indo fried chicken). Real caution found: everything is reportedly fried in one shared fryer, and some diners with celiac disease report being turned away due to cross-contamination risk in the small kitchen. Call ahead before planning to eat here with celiac disease.',
    gfOptions: [],
    kitchenNotes:
      'Reportedly everything on the menu is fried in a shared fryer. Some customers with celiac disease have said staff declined to serve them due to cross-contamination concerns in the small kitchen.',
    reviewFindings: [
      {
        finding:
          'Some diners with celiac disease reported being denied service or offered very limited safe options due to the shared fryer and small kitchen.',
        tone: 'negative',
      },
    ],
    questionsToAsk: [
      'Can the kitchen accommodate celiac disease at all, given the shared fryer?',
      'Are there any dishes that avoid the fryer entirely?',
    ],
  },
  noInfoFound(
    'Ma.dé',
    'Nolita, Manhattan',
    "French-Indonesian (Wayan's sibling spot)",
    '$60 3-course dinner',
    "This is a sibling restaurant to Wayan (see above), which has reported shared-fryer cross-contamination risk — worth confirming whether Ma.dé's kitchen setup is separate before assuming otherwise.",
    'https://www.ma-de-nyc.com/',
    'Village / Chelsea / SoHo / LES',
    [
      {
        finding:
          'Findmeglutenfree.com lists Ma•dé as not a dedicated gluten-free facility and directs diners to contact the restaurant directly — no specific dish-level reports posted there yet.',
        tone: 'mixed',
      },
    ],
  ),
  {
    name: 'Momoya Soho',
    neighborhood: 'SoHo, Manhattan',
    menuUrl: 'https://www.momoyanyc.com/pages/menu-soho-dinner',
    category: 'Village / Chelsea / SoHo / LES',
    gfStatus: 'marked_items',
    celiacVerdict: 'proceed_with_caution',
    verdictReason:
      'Participating in NYC Restaurant Week Summer 2026 (Elevated Japanese — $30 2-course lunch / $60 3-course dinner, sushi tasting). Gluten-free items are marked on the menu and gluten-free soy sauce is available, though some diners were told only sushi was truly safe.',
    gfOptions: [
      { name: 'Gluten-free soy sauce', note: 'Used for select rolls' },
      { name: 'Sushi/sashimi', note: 'Naturally gluten-free' },
    ],
    kitchenNotes: null,
    reviewFindings: [
      {
        finding:
          'Staff are reported to be knowledgeable about celiac safety and offer gluten-free soy sauce.',
        tone: 'positive',
      },
      {
        finding:
          'Some diners reported waiters saying only sushi was truly safe, despite other items being marked gluten-free on the menu.',
        tone: 'mixed',
      },
    ],
    questionsToAsk: [
      'Beyond sushi, which GF-marked items does staff consider truly celiac-safe?',
      'Is the gluten-free soy sauce used consistently across all marked dishes?',
    ],
  },
  {
    name: 'Momofuku Noodle Bar',
    neighborhood: 'East Village & Uptown, Manhattan',
    category: 'Village / Chelsea / SoHo / LES',
    gfStatus: 'some_options',
    celiacVerdict: 'proceed_with_caution',
    verdictReason:
      'Participating in NYC Restaurant Week Summer 2026 (Asian Noodles — $45 2-course lunch / $60 3-course dinner, ramen and hand rolls). No dedicated GF menu; the main gluten-free option is a modified ginger scallion dish with rice substituted for noodles.',
    gfOptions: [
      {
        name: 'Ginger Scallion Rice (GF adaptation)',
        note: "Rice substituted for noodles; shiitake mushrooms removed since they're prepared with a gluten-containing soy sauce",
      },
    ],
    kitchenNotes:
      'No dedicated gluten-free menu or fryer reported; options are limited to one modified dish.',
    reviewFindings: [],
    questionsToAsk: [
      'Is the ginger scallion rice dish still available and prepared the same way?',
      'Are there any other off-menu GF adaptations the kitchen can make?',
    ],
  },

  // ============================================================
  // Financial District / Downtown / South Street Seaport
  // ============================================================

  {
    name: 'Crown Shy',
    neighborhood: 'Financial District, Manhattan',
    menuUrl: 'https://www.crownshy.nyc/menus/',
    category: 'Financial District / Downtown',
    gfStatus: 'marked_items',
    celiacVerdict: 'promising',
    verdictReason:
      'Participating in NYC Restaurant Week Summer 2026 (Contemporary American — $45 lunch / $60 dinner, satsuma ice cream with toasted marshmallow). About three-quarters of the menu is reportedly GF-adaptable, with gluten-free bread and several celiac-safe desserts.',
    gfOptions: [
      { name: 'Gluten-free bread', note: null },
      { name: 'Celiac-safe desserts', note: 'Several options reported' },
    ],
    kitchenNotes:
      'About three-quarters of the menu is reportedly GF-adaptable — everything except a couple of pasta dishes and some fried items. Fried garnishes can be served on the side.',
    reviewFindings: [
      {
        finding:
          'Staff are described as knowledgeable about cross-contamination and provide gluten-free bread.',
        tone: 'positive',
      },
      { finding: 'Reviewers noted several celiac-safe dessert options.', tone: 'positive' },
    ],
    questionsToAsk: [
      "Which pasta and fried dishes can't be made gluten-free?",
      'Can fried garnishes be left off or served separately for all dishes?',
    ],
  },
  {
    name: "Delmonico's",
    neighborhood: '56 Beaver St, Financial District, Manhattan',
    menuUrl: 'https://www.theoriginaldelmonicos.com/menus/',
    category: 'Financial District / Downtown',
    gfStatus: 'some_options',
    celiacVerdict: 'proceed_with_caution',
    verdictReason:
      'Participating in NYC Restaurant Week Summer 2026 (Classic American Steakhouse — $60 lunch/dinner/brunch, signature Delmonico rib-eye). No dedicated GF menu at this historic Financial District location, but some diners with celiac report knowledgeable servers who proactively discuss cross-contamination.',
    gfOptions: [{ name: 'Steak', note: 'Naturally gluten-free, reported safe option' }],
    kitchenNotes: null,
    reviewFindings: [
      {
        finding:
          'Some diners with celiac reported servers were knowledgeable and proactively discussed cross-contamination concerns.',
        tone: 'positive',
      },
    ],
    questionsToAsk: [
      'Which sauces and sides are confirmed gluten-free?',
      'Can the kitchen confirm steak preparation avoids cross-contact?',
    ],
  },
  noInfoFound(
    'La Marchande',
    '88 Wall St, Financial District, Manhattan',
    'French Brasserie',
    '$45 lunch / $60 dinner, French onion dumplings in mushroom consommé',
    null,
    'https://www.lamarchandenyc.com/menus/',
    'Financial District / Downtown',
  ),
  {
    name: 'Manhatta',
    neighborhood: '28 Liberty St, Financial District, Manhattan',
    category: 'Financial District / Downtown',
    gfStatus: 'marked_items',
    celiacVerdict: 'proceed_with_caution',
    verdictReason:
      'Participating in NYC Restaurant Week Summer 2026 (Contemporary American — $60 lunch/brunch, dry-aged burger with koji onion). Most of the menu is reported to be gluten-free or adaptable with house-made GF bread, though one reviewer noted fewer options since reopening post-pandemic.',
    gfOptions: [{ name: 'House-made gluten-free bread', note: null }],
    kitchenNotes:
      'Staff reportedly ask about allergies and whether cross-contamination risk is acceptable to the guest.',
    reviewFindings: [
      {
        finding:
          'Most of the menu is reported to be gluten-free or adaptable, with attentive staff.',
        tone: 'positive',
      },
      {
        finding:
          'One reviewer said the restaurant was celiac-friendly before the pandemic but has had fewer options since reopening.',
        tone: 'negative',
      },
    ],
    questionsToAsk: [
      'How many gluten-free options are currently on the menu post-reopening?',
      'Is the gluten-free bread made in a separate area from regular bread?',
    ],
  },
  noInfoFound(
    'Anassa Taverna',
    '104 North End Ave, Battery Park City, Manhattan',
    'Greek',
    '$30/$45/$60 prix-fixe',
    null,
    'https://anassataverna.com/new-york-anassa-taverna-menus-downtown',
    'Financial District / Downtown',
    [
      {
        finding:
          'Findmeglutenfree.com has an Anassa Taverna listing with one account of calling ahead: the cook confirmed the food would be prepared separately and talked the diner through what was safe. Caveat: the listing\'s address details point to a different Anassa Taverna location, not this Battery Park City one, so treat this as "the restaurant group has a track record of accommodating advance requests," not a confirmed report for this specific location.',
        tone: 'mixed',
      },
    ],
  ),
  noInfoFound(
    'Casa Oaxaca',
    '301 South End Ave, Battery Park City, Manhattan',
    'Mexican',
    '$30/$45/$60 prix-fixe',
    'Search results mostly surfaced a same-named restaurant in Oaxaca, Mexico — a different business — so no NYC-specific GF information is included here.',
    'https://www.casaoaxacany.com/',
    'Financial District / Downtown',
  ),
  {
    name: 'Carne Mare',
    neighborhood: '89 South St, South Street Seaport, Manhattan',
    menuUrl: 'https://www.carnemare.com/menus/',
    category: 'Financial District / Downtown',
    gfStatus: 'some_options',
    celiacVerdict: 'proceed_with_caution',
    verdictReason:
      'Participating in NYC Restaurant Week Summer 2026 (Italian/Seafood — $30/$45/$60 prix-fixe). This Italian chophouse is confirmed to offer vegetarian and gluten-free options generally, though no specific dish-level detail was found.',
    gfOptions: [],
    kitchenNotes: null,
    reviewFindings: [],
    questionsToAsk: [
      'Which specific chophouse dishes are prepared gluten-free?',
      'Can the kitchen confirm cross-contact precautions for celiac guests?',
    ],
  },
  {
    name: 'Mezze on the River',
    neighborhood: '375 South End Ave, Battery Park City, Manhattan',
    menuUrl: 'https://www.mezzeontheriver.com/menus/',
    category: 'Financial District / Downtown',
    gfStatus: 'marked_items',
    celiacVerdict: 'proceed_with_caution',
    verdictReason:
      'Participating in NYC Restaurant Week Summer 2026 (Mediterranean — $30/$45/$60 prix-fixe). Several menu items are explicitly marked GF, including seafood skewers and Greek flatbread.',
    gfOptions: [
      { name: 'Pan Roasted Salmon Skewers', note: 'Marked GF' },
      { name: 'Grilled Filet Mignon Skewers', note: 'Marked GF' },
      { name: 'Greek Flatbread', note: 'Marked GF' },
      { name: 'Roasted Beets', note: 'Marked GF and vegan' },
    ],
    kitchenNotes: null,
    reviewFindings: [],
    questionsToAsk: [
      'Are the GF-marked skewers grilled on shared equipment with non-GF items?',
      'Is the Greek flatbread confirmed free of wheat-based ingredients?',
    ],
  },
  {
    name: 'Skinos',
    neighborhood: '123 Washington St, Financial District, Manhattan',
    menuUrl: 'https://skinos123.com/menu',
    category: 'Financial District / Downtown',
    gfStatus: 'marked_items',
    celiacVerdict: 'proceed_with_caution',
    verdictReason:
      'Participating in NYC Restaurant Week Summer 2026 (Greek/Mediterranean — $30/$45/$60 prix-fixe). Multiple vegetarian and gluten-free options are clearly marked on the menu, including Greek salads, dolmades, and most seafood preparations.',
    gfOptions: [
      { name: 'Greek salad', note: 'Marked GF' },
      { name: 'Dolmades', note: 'Marked GF' },
      { name: 'Seafood preparations', note: 'Most are naturally gluten-free' },
    ],
    kitchenNotes: null,
    reviewFindings: [],
    questionsToAsk: [
      'Which seafood preparations use breading or flour-based sauces?',
      'Can dolmades be confirmed free of any wheat filler?',
    ],
  },
  {
    name: 'Temple Court',
    neighborhood: '5 Beekman St, Financial District, Manhattan',
    menuUrl: 'https://www.templecourtnyc.com/menu/breakfast/',
    category: 'Financial District / Downtown',
    gfStatus: 'marked_items',
    celiacVerdict: 'proceed_with_caution',
    verdictReason:
      "Participating in NYC Restaurant Week Summer 2026 (Contemporary French — $30/$45/$60 prix-fixe). Tom Colicchio's restaurant inside The Beekman Hotel marks several breakfast items as gluten-free, including a full GF breakfast plate.",
    gfOptions: [
      {
        name: 'Beekman Breakfast (GF)',
        note: 'Two eggs, home fries, gluten-free toast substitute, bacon or sausage',
      },
      { name: 'Smoked Whitefish Benedict', note: 'Marked GF' },
      { name: 'Egg White Omelette', note: 'Spinach, roasted tomato, goat cheese' },
    ],
    kitchenNotes: null,
    reviewFindings: [],
    questionsToAsk: [
      'Are the GF breakfast items available at dinner service too, or only breakfast?',
      'Can the kitchen confirm cross-contamination protocols for celiac guests?',
    ],
  },
  {
    name: 'The Fulton',
    neighborhood: '89 South St, South Street Seaport, Manhattan',
    menuUrl: 'https://www.thefulton.nyc/',
    category: 'Financial District / Downtown',
    gfStatus: 'some_options',
    celiacVerdict: 'proceed_with_caution',
    verdictReason:
      "Participating in NYC Restaurant Week Summer 2026 (Seafood/American — $30/$45/$60 prix-fixe). Jean-Georges' seafood restaurant is confirmed to offer gluten-free options as part of its general dietary accommodations, though no dish-level detail was found.",
    gfOptions: [],
    kitchenNotes: null,
    reviewFindings: [],
    questionsToAsk: [
      'Which seafood dishes are confirmed gluten-free?',
      'Can the kitchen confirm cross-contact precautions?',
    ],
  },
  {
    name: 'Maison Passerelle',
    neighborhood: '1 Wall St, Financial District, Manhattan',
    menuUrl: 'https://maisonpasserellenyc.com/',
    category: 'Financial District / Downtown',
    gfStatus: 'dedicated_menu',
    celiacVerdict: 'promising',
    verdictReason:
      "Participating in NYC Restaurant Week Summer 2026 (French — $30/$45/$60 prix-fixe). Chef Gregory Gourdet's prix-fixe/tasting menu here is entirely gluten- and dairy-free by design — not a special accommodation, the whole concept.",
    gfOptions: [
      { name: 'Full prix-fixe/tasting menu', note: 'Entirely gluten- and dairy-free by design' },
      { name: 'Strawberry Grouper with Pepper Confit', note: null },
      { name: 'Cane Syrup-Glazed Duck', note: 'West African-inspired tamarind jus' },
    ],
    kitchenNotes:
      'The whole menu is gluten- and dairy-free by default. Fries are seasoned with a malt-vinegar seasoning after frying, which can be requested on the side to avoid cross-contact.',
    reviewFindings: [
      {
        finding:
          'The menu is described as entirely gluten- and dairy-free, with inclusivity built into the concept from the start.',
        tone: 'positive',
      },
    ],
    questionsToAsk: [
      'Can the malt-vinegar seasoning on fries be left off or served separately?',
      'Are any add-ons or off-menu items not gluten-free?',
    ],
  },
  {
    name: 'Le District Bar & Bistro',
    neighborhood: '225 Liberty St, Financial District, Manhattan',
    menuUrl: 'https://www.ledistrict.com/bar-bistro',
    category: 'Financial District / Downtown',
    gfStatus: 'some_options',
    celiacVerdict: 'proceed_with_caution',
    verdictReason:
      'Participating in NYC Restaurant Week Summer 2026 (French Bistro — $30/$45/$60 prix-fixe). Offers vegetarian, vegan, and gluten-free options, but its signature crepes are explicitly not gluten-free.',
    gfOptions: [],
    kitchenNotes:
      'Crepes, a signature item here, are explicitly not gluten-free. Other vegetarian/vegan/GF options exist elsewhere on the menu.',
    reviewFindings: [
      {
        finding:
          'The menu includes a range of vegetarian, vegan, and gluten-free options outside of the crepe program.',
        tone: 'positive',
      },
      {
        finding: 'The crepes, a house specialty, are confirmed not gluten-free.',
        tone: 'negative',
      },
    ],
    questionsToAsk: [
      'Which specific dishes outside the crepe menu are confirmed gluten-free?',
      'Is there a gluten-free dessert alternative to the crepes?',
    ],
  },
  {
    name: 'Brooklyn Chop House',
    neighborhood: '150 Nassau St, Financial District, Manhattan',
    menuUrl: 'https://www.brooklynchophouse.com/menus/',
    category: 'Financial District / Downtown',
    gfStatus: 'some_options',
    celiacVerdict: 'proceed_with_caution',
    verdictReason:
      'Participating in NYC Restaurant Week Summer 2026 (Steakhouse — $30/$45/$60 prix-fixe). This steakhouse/Asian-fusion spot has mixed reporting — some listings note GF options are available, but no dedicated GF menu was confirmed.',
    gfOptions: [],
    kitchenNotes: null,
    reviewFindings: [
      {
        finding:
          "Some listings note gluten-free options are available, though a dedicated GF menu wasn't confirmed.",
        tone: 'mixed',
      },
    ],
    questionsToAsk: [
      'Which steak or Peking duck preparations are confirmed gluten-free?',
      'Are soy-based sauces available in a gluten-free version?',
    ],
  },
  {
    name: 'Saint Ambroeus — Brookfield',
    neighborhood: '230 Vesey St, Financial District, Manhattan',
    menuUrl: 'https://www.santambroeus.com/pages/brookfield-place-menu',
    category: 'Financial District / Downtown',
    gfStatus: 'marked_items',
    celiacVerdict: 'proceed_with_caution',
    verdictReason:
      'Participating in NYC Restaurant Week Summer 2026 (Italian Café — $30/$45/$60 prix-fixe). Gluten-free pasta is available, and the majority of the menu is naturally gluten-free or adaptable — but you must proactively ask for separate pasta water.',
    gfOptions: [{ name: 'Gluten-free pasta', note: 'Cooked in a separate pot only if requested' }],
    kitchenNotes:
      "You must tell your server you need gluten-free pasta so it's cooked in a separate pot of water — otherwise all pasta is cooked in the same pot. Breads and baked goods are prepared in a facility that also handles wheat, nuts, and dairy.",
    reviewFindings: [
      {
        finding:
          'The majority of the menu is naturally gluten-free or can be made so, with dish descriptions clearly stating ingredients.',
        tone: 'positive',
      },
    ],
    questionsToAsk: [
      'Will the gluten-free pasta be cooked in a separate pot every time, or only if requested?',
      'Which baked goods are safest given the shared allergen facility?',
    ],
  },
  {
    name: 'Industry Kitchen',
    neighborhood: '70 South St, South Street Seaport, Manhattan',
    menuUrl: 'https://www.industry-kitchen.com/menus/',
    category: 'Financial District / Downtown',
    gfStatus: 'marked_items',
    celiacVerdict: 'proceed_with_caution',
    verdictReason:
      'Participating in NYC Restaurant Week Summer 2026 (Contemporary American — $30/$45/$60 prix-fixe). Offers a gluten-free pizza crust and GF-marked items, but staff reportedly steer diners away from the pizza when cross-contamination is raised directly.',
    gfOptions: [
      { name: 'Gluten-free pizza crust', note: 'Available' },
      { name: 'Salads with GF protein add-on', note: null },
    ],
    kitchenNotes:
      'When diners raised cross-contamination concerns directly, staff reportedly recommended avoiding the GF-crust pizza and a few other dishes despite the option being listed — ask specifically which items staff consider truly safe.',
    reviewFindings: [
      {
        finding:
          'When pressed about cross-contamination, staff reportedly steered diners away from the pizza despite the gluten-free crust option.',
        tone: 'mixed',
      },
    ],
    questionsToAsk: [
      "Which specific dishes does the kitchen consider genuinely celiac-safe, beyond what's marked GF?",
      'Is the GF pizza crust baked in a separate oven or pan?',
    ],
  },
  {
    name: 'One Dine',
    neighborhood: '117 West St, One World Trade, Manhattan',
    menuUrl: 'https://www.oneworldobservatory.com/bar-restaurant/',
    category: 'Financial District / Downtown',
    gfStatus: 'some_options',
    celiacVerdict: 'proceed_with_caution',
    verdictReason:
      'Participating in NYC Restaurant Week Summer 2026 (Contemporary — $30/$45/$60 prix-fixe). No dedicated GF menu atop One World Observatory, but staff can adjust meals on request and are reported knowledgeable about cross-contamination.',
    gfOptions: [],
    kitchenNotes: null,
    reviewFindings: [
      {
        finding:
          'One celiac diner reported having the grilled chicken Caesar salad with no reaction.',
        tone: 'positive',
      },
      {
        finding:
          'Staff are described as knowledgeable about gluten-free needs and cross-contamination.',
        tone: 'positive',
      },
    ],
    questionsToAsk: [
      'Which dishes besides the grilled chicken Caesar has the kitchen successfully adapted for celiac guests?',
      'Can the kitchen confirm cross-contact precautions given the high-volume tourist setting?',
    ],
  },

  // ============================================================
  // Brooklyn / Queens
  // ============================================================

  {
    name: 'Francie',
    neighborhood: 'Williamsburg, Brooklyn',
    menuUrl: 'https://www.franciebrooklyn.com/menus/',
    category: 'Brooklyn / Queens',
    gfStatus: 'marked_items',
    celiacVerdict: 'proceed_with_caution',
    verdictReason:
      'Participating in NYC Restaurant Week Summer 2026 (French-Italian — $60 dinner, rigatoni with hot Italian duck sausage). Offers gluten-free and vegetarian options with allergens clearly marked on the menu.',
    gfOptions: [],
    kitchenNotes: null,
    reviewFindings: [
      {
        finding:
          'Allergens are clearly marked on the menu, making it easier to identify gluten-free dishes.',
        tone: 'positive',
      },
    ],
    questionsToAsk: [
      'Does the kitchen have a separate prep area for gluten-free orders?',
      'Which handmade pasta dishes, if any, can be made gluten-free?',
    ],
  },
  {
    name: 'Lore',
    neighborhood: 'Prospect Heights, Brooklyn',
    menuUrl: 'https://www.lorebrooklyn.com/menu/dinner/',
    category: 'Brooklyn / Queens',
    gfStatus: 'marked_items',
    celiacVerdict: 'proceed_with_caution',
    verdictReason:
      "Participating in NYC Restaurant Week Summer 2026 (Global/Fusion — $30–$45, lamb chapli kebab and pear granita). Has gluten-free menu items, but real caution: reviewers say GF labeling doesn't always match what's actually served, and the fryer isn't dedicated.",
    gfOptions: [{ name: 'Chickpea-based salad', note: 'Gluten-free' }],
    kitchenNotes:
      "Reviewers report that gluten-free labeling on the menu doesn't always match reality in the kitchen — confirm each dish is actually GF on the day you visit. Staff will disclose if the fryer isn't dedicated if you specifically mention celiac disease or a gluten allergy.",
    reviewFindings: [
      {
        finding:
          "Reviewers caution that GF menu labels have not always matched what's actually served.",
        tone: 'negative',
      },
    ],
    questionsToAsk: [
      "Can staff confirm today's gluten-free items match the printed menu?",
      'Is the fryer dedicated or shared, and which dishes use it?',
    ],
  },
  {
    name: 'Sweet Catch',
    neighborhood: 'Prospect Lefferts Gardens, Brooklyn',
    menuUrl: 'https://www.sweetcatchbk.com/menu',
    category: 'Brooklyn / Queens',
    gfStatus: 'marked_items',
    celiacVerdict: 'proceed_with_caution',
    verdictReason:
      'Participating in NYC Restaurant Week Summer 2026 (Lowcountry Seafood — $60 brunch/dinner, braised oxtail linguine). Gluten-free items are explicitly marked ' +
      '"GF" on the menu, with positive reviews mentioning GF and vegan-GF dishes.',
    gfOptions: [],
    kitchenNotes: null,
    reviewFindings: [
      {
        finding:
          'The menu explicitly marks gluten-free items, and reviewers mention positive experiences with GF and vegan-GF dishes.',
        tone: 'positive',
      },
    ],
    questionsToAsk: [
      'Are GF-marked seafood dishes prepared away from breaded or fried items?',
      'Is the seafood boil safe for celiac guests?',
    ],
  },
  {
    name: 'Hupo',
    neighborhood: 'Long Island City, Queens',
    menuUrl: 'https://hupo.nyc/',
    category: 'Brooklyn / Queens',
    gfStatus: 'marked_items',
    celiacVerdict: 'risky',
    verdictReason:
      'Participating in NYC Restaurant Week Summer 2026 (Szechuan Chinese — $60 dinner, four courses with scallion oil jumbo shrimp). Real caution: some dishes labeled "GF" on the menu have reportedly still contained gluten, and some staff didn\'t understand what gluten-free means. Confirm every dish carefully before ordering.',
    gfOptions: [
      { name: 'Sautéed Shanghai bok choy with garlic', note: 'Marked GF on menu' },
      { name: 'Snow pea shoots with garlic', note: 'Marked GF on menu' },
      { name: 'Dry-fried green beans', note: 'Marked GF on menu' },
    ],
    kitchenNotes:
      "Some items labeled 'GF' on the menu have reportedly still contained gluten, and some staff did not understand what gluten-free means. The kitchen reportedly washes the wok between dishes to reduce cross-contact but cannot guarantee it.",
    reviewFindings: [
      {
        finding:
          'Some items labeled gluten-free on the menu reportedly still contained gluten when served.',
        tone: 'negative',
      },
      {
        finding:
          "Staff reportedly wash the wok between dishes to reduce cross-contact, but can't guarantee it.",
        tone: 'mixed',
      },
    ],
    questionsToAsk: [
      'Can the kitchen double-confirm which specific dishes are truly gluten-free before ordering?',
      'Has staff training on gluten-free requirements improved since these reports?',
    ],
  },

  // ============================================================
  // Upper East Side
  // ============================================================

  {
    name: 'Cafe Boulud',
    neighborhood: 'Upper East Side, Manhattan',
    menuUrl: 'https://cafeboulud.com/nyc/our-menu/',
    category: 'Upper East Side',
    gfStatus: 'marked_items',
    celiacVerdict: 'proceed_with_caution',
    verdictReason:
      'Participating in NYC Restaurant Week Summer 2026 ($30/$45/$60 prix-fixe). No dedicated GF menu, but one reviewer described the manager working directly with the kitchen to prepare gluten-free dishes separately — something they said is hard to find in NYC.',
    gfOptions: [],
    kitchenNotes: null,
    reviewFindings: [
      {
        finding:
          'One reviewer said the restaurant manager listened to their celiac needs and worked with the kitchen to prepare gluten-free dishes separately to prevent cross-contamination — something they noted is hard to find in NYC.',
        tone: 'positive',
      },
    ],
    questionsToAsk: [
      'Can a manager coordinate separate prep for celiac orders in advance?',
      "Which of Chef Boulud's menu categories has the most gluten-free options?",
    ],
  },
  noInfoFound(
    'Majorelle',
    'Upper East Side, Manhattan',
    'French-Moroccan',
    '$30/$45/$60 prix-fixe',
    null,
    'https://www.lowellhotel.com/restaurants-and-bar/majorelle/57-1/',
    'Upper East Side',
  ),
  {
    name: 'Mission Ceviche',
    neighborhood: 'Upper East Side, Manhattan',
    menuUrl: 'https://www.missionceviche.com/upper-east-side-menu/',
    category: 'Upper East Side',
    gfStatus: 'marked_items',
    celiacVerdict: 'proceed_with_caution',
    verdictReason:
      'Participating in NYC Restaurant Week Summer 2026 (Peruvian — $30/$45/$60 prix-fixe). Ceviche, tartare, and several seafood and risotto dishes are described as naturally gluten-free, made to order.',
    gfOptions: [
      { name: 'Ceviche (made to order)', note: 'Naturally gluten-free' },
      { name: 'Tartare', note: 'Naturally gluten-free' },
      { name: 'Octopus with cilantro oil', note: 'Naturally gluten-free' },
    ],
    kitchenNotes: null,
    reviewFindings: [],
    questionsToAsk: [
      'Are the risotto dishes confirmed free of any wheat-based thickener?',
      'Is there cross-contact risk from a shared kitchen with fried items?',
    ],
  },
  {
    name: 'BLT Prime',
    neighborhood: 'Upper East Side, Manhattan',
    menuUrl: 'https://www.bltrestaurants.com/location/blt-prime-new-york/',
    category: 'Upper East Side',
    gfStatus: 'some_options',
    celiacVerdict: 'proceed_with_caution',
    verdictReason:
      'Participating in NYC Restaurant Week Summer 2026 ($30/$45/$60 prix-fixe). Generally offers vegetarian and gluten-free options, though one reviewer described a group event dinner here as "not GF friendly."',
    gfOptions: [],
    kitchenNotes: null,
    reviewFindings: [
      {
        finding:
          'The restaurant is generally described as offering vegetarian and gluten-free options.',
        tone: 'positive',
      },
      {
        finding: "One reviewer described a group dinner event as 'not GF friendly.'",
        tone: 'negative',
      },
    ],
    questionsToAsk: [
      'Is gluten-free accommodation different for set event menus versus standard à la carte dining?',
      'Which cuts and sides are confirmed safest for celiac guests?',
    ],
  },
  {
    name: 'JoJo',
    neighborhood: 'Upper East Side, Manhattan',
    menuUrl: 'https://www.jojorestaurantnyc.com/menus/dinner',
    category: 'Upper East Side',
    gfStatus: 'some_options',
    celiacVerdict: 'proceed_with_caution',
    verdictReason:
      "Participating in NYC Restaurant Week Summer 2026 ($30/$45/$60 prix-fixe). Jean-Georges' original restaurant offers vegetarian and gluten-free options with staff described as knowledgeable about ingredients.",
    gfOptions: [],
    kitchenNotes: null,
    reviewFindings: [],
    questionsToAsk: [
      'Which farm-to-table dishes are confirmed gluten-free?',
      'Can the kitchen provide detailed ingredient information on request?',
    ],
  },
  {
    name: 'La Pecora Bianca',
    neighborhood: 'Upper East Side, Manhattan',
    menuUrl: 'https://www.lapecorabianca.com/upper-east-side-menus/',
    category: 'Upper East Side',
    gfStatus: 'marked_items',
    celiacVerdict: 'proceed_with_caution',
    verdictReason:
      'Participating in NYC Restaurant Week Summer 2026 (Italian — $30/$45/$60 prix-fixe). House-made gluten-free pasta is available on request, with the pasta machine reportedly cleaned before making the GF batch.',
    gfOptions: [{ name: 'Gluten-free pasta', note: 'House-made, available on request' }],
    kitchenNotes:
      'The pasta machine is reportedly cleaned before making the gluten-free batch, though some reviewers note cross-contamination caution may lapse during busy service.',
    reviewFindings: [
      {
        finding:
          "Staff reportedly inform diners of GF pasta precautions before they're even seated.",
        tone: 'positive',
      },
      {
        finding: 'Some reviews mention less consistent caution during busy periods.',
        tone: 'mixed',
      },
    ],
    questionsToAsk: [
      'Is the pasta machine cleaned before every gluten-free order, even during busy service?',
      'Which sauces are confirmed gluten-free?',
    ],
  },
  noInfoFound(
    'Tha Phraya',
    'Upper East Side, Manhattan',
    'Thai',
    '$30/$45/$60 prix-fixe',
    null,
    'https://www.thaphraya.com/',
    'Upper East Side',
  ),
  {
    name: 'A La Turka',
    neighborhood: 'Upper East Side, Manhattan',
    menuUrl: 'https://www.alaturkany.com/menu',
    category: 'Upper East Side',
    gfStatus: 'some_options',
    celiacVerdict: 'proceed_with_caution',
    verdictReason:
      'Participating in NYC Restaurant Week Summer 2026 (Turkish — $30/$45/$60 prix-fixe). Offers gluten-free options with staff described as knowledgeable about allergens; the kebab-forward menu includes several naturally GF-friendly grilled dishes.',
    gfOptions: [{ name: 'Grilled kebabs', note: 'Naturally gluten-free (confirm marinades)' }],
    kitchenNotes: null,
    reviewFindings: [],
    questionsToAsk: [
      'Are the kebab marinades confirmed free of soy sauce or other wheat-based ingredients?',
      'Which mezze are safe for celiac guests?',
    ],
  },
  {
    name: "Cafe D'Alsace",
    neighborhood: 'Upper East Side, Manhattan',
    menuUrl: 'https://www.cafedalsace.com/menu/dinner/',
    category: 'Upper East Side',
    gfStatus: 'some_options',
    celiacVerdict: 'proceed_with_caution',
    verdictReason:
      'Participating in NYC Restaurant Week Summer 2026 (French — $30/$45/$60 prix-fixe). Offers vegetarian and gluten-free options with staff described as accommodating when informed in advance — but croutons are now reportedly dried in the fryer, a specific cross-contact risk.',
    gfOptions: [],
    kitchenNotes:
      'Croutons are reportedly now dried in the fryer, which may be shared with other items — a specific cross-contact risk worth asking about.',
    reviewFindings: [
      {
        finding:
          'Staff are described as accommodating and knowledgeable about dietary needs when informed in advance.',
        tone: 'positive',
      },
      {
        finding: 'Croutons drying in the fryer is a specific noted cross-contamination risk.',
        tone: 'negative',
      },
    ],
    questionsToAsk: [
      'Is the fryer used for croutons shared with other gluten-containing items?',
      'Which naturally gluten-free dishes does the kitchen recommend for celiac guests?',
    ],
  },
];

// Sources (restaurant list): Time Out New York, Forbes, Downtown Alliance,
// East Side Feed (see git history for exact URLs). GF-specific details were
// researched restaurant-by-restaurant via web search against celiac/GF
// review sites (findmeglutenfree.com, Yelp, Tripadvisor) and each
// restaurant's own site/menu.
