export const horizontal = "3/2";
export const vertical = "2/3";

export interface Photo {
  /**
   * S3 key relative to the resizer base, e.g. "european-feel/venice-first-impression.jpg".
   * This is a STORAGE path, not a statement of collection membership — a photo
   * stored under `home-feed/` can still belong to a collection (and several do).
   * Membership is declared once, in `collectionsData` below.
   */
  src: string;
  /** `horizontal` ("3/2") or `vertical` ("2/3"). */
  aspectRatio: string;
  place?: string;
  year?: string;
  description?: string;
}

/**
 * THE source of truth: every photo on the site, exactly once.
 *
 * Order is the curated Overview feed order — this array *is* `homeFeed`.
 * Collections don't restate any of these fields; they list `src` keys and the
 * records are resolved from here (see `collectionsData`/`galleriesData`), so a
 * place or description is only ever edited in one spot. It also means a
 * collection photo cannot be missing from the feed: a `src` that isn't in this
 * array throws at module load rather than silently vanishing from Overview.
 *
 * Ordering intent (unchanged):
 *   - Opens on a strong vertical, since the intro animation deals the whole
 *     grid out from this first frame.
 *   - Orientations are interleaved in short runs (mostly 1-3 verticals or 1-2
 *     horizontals in a row, never more than 5 verticals or 3 horizontals
 *     consecutively, and no 4-wide row is ever all-horizontal) so the 4-column
 *     grid keeps its irregular Swiss rhythm rather than reading as a grid of
 *     uniform rows.
 *   - Kept and retired collections are round-robin interleaved rather than
 *     grouped, so consecutive tiles almost always come from different
 *     collections/trips.
 *
 * To add a photo: add one line here, and — if it belongs to a collection — its
 * `src` to that collection's `photos` list.
 */
export const photos: Photo[] = [
  { src: "european-feel/galeries-lafayette-paris.jpg", aspectRatio: vertical, place: "Paris", year: "2023", description: "Galeries Lafayette" },
  { src: "european-feel/venice-first-impression.jpg", aspectRatio: vertical, place: "Venice, Italy", year: "2024", description: "First impression" },
  { src: "european-feel/paris-city-bike-french-flag.jpg", aspectRatio: vertical, place: "Paris", year: "2023" },
  { src: "home-feed/kfc-road-sign-harman.jpg", aspectRatio: vertical, year: "2026", description: "KFC" },
  { src: "home-feed/girls-on-a-boat-amsterdam.jpg", aspectRatio: vertical, place: "Amsterdam", year: "2026", description: "Sunbathing" },
  { src: "european-feel/malaga-cathedral.jpg", aspectRatio: vertical, place: "Malaga, Spain", year: "2023", description: "Santa Iglesia Catedral Basílica de la Encarnación" },
  { src: "home-feed/ryanair-plane-view.jpg", aspectRatio: vertical, year: "2024", description: "Window seat" },
  { src: "european-feel/hanging-clothes-between-houses-venice.jpg", aspectRatio: vertical, place: "Venice, Italy", year: "2024" },
  { src: "european-feel/malaga-view-from-the-top.jpg", aspectRatio: horizontal, place: "Malaga", year: "2023", description: "La Malagueta" },
  { src: "european-feel/rainy-sky-paris-city-center.jpg", aspectRatio: vertical, place: "Paris", year: "2023" },
  { src: "home-feed/statues-at-the-museum.jpg", aspectRatio: horizontal, place: "Langen Foundation", year: "2025" },
  { src: "home-feed/bath-market-uk.jpg", aspectRatio: vertical, place: "Bath Guildhall Market", year: "2025", description: "Belts cut to size" },
  { src: "home-feed/leaves-in-the-darkness.jpg", aspectRatio: vertical, year: "2024" },
  { src: "home-feed/cat-on-the-beach-malaga.jpg", aspectRatio: horizontal, place: "Malaga", year: "2023", description: "A cat on the beach" },
  { src: "european-feel/lyon-street-in-shadow.jpg", aspectRatio: vertical, place: "Lyon, France", year: "2025" },
  { src: "home-feed/spring-blooming-trees.jpg", aspectRatio: vertical, year: "2023" },
  { src: "home-feed/palm-trees-malaga.jpg", aspectRatio: vertical, place: "Malaga, Spain", year: "2023" },
  { src: "home-feed/berlin-u-bahn-on-film.jpg", aspectRatio: horizontal, place: "Berlin", year: "2025", description: "U-Bahn" },
  { src: "harman-phoenix/berlin-museum-stature.jpg", aspectRatio: horizontal, place: "Deutsches Historisches Museum, Berlin", year: "2025" },
  { src: "jazzy-blues/design-books-jazzy-blues.jpg", aspectRatio: vertical, place: "Düsseldorf", year: "2023", description: "This brutal world" },
  { src: "home-feed/night-eiffel-tower-paris-pentax17.jpg", aspectRatio: vertical, place: "Paris", year: "2024", description: "The Eiffel Tower at night" },
  { src: "home-feed/ukraine-landscape-kyiv-region.jpg", aspectRatio: horizontal, place: "Ukraine", year: "2022" },
  { src: "alpine-escape/duck-on-fallen-tree-thun-lake.jpg", aspectRatio: vertical, place: "Lake Thun", year: "2024", description: "Lonely Duck" },
  { src: "noir-et-blanc/mohnesee-in-winter-bw.jpg", aspectRatio: horizontal, place: "Möhnesee", year: "2025", description: "It felt as if this place existed on another planet." },
  { src: "harman-phoenix/whaet-filed-harman.jpg", aspectRatio: vertical, place: "Germany", year: "2025", description: "Golden fields" },
  { src: "jazzy-blues/jazzy-blues-chamomile.jpg", aspectRatio: horizontal, year: "2023", description: "Daisies at the neighbor's house" },
  { src: "european-feel/montmartre-rain-street-paris.jpg", aspectRatio: vertical, place: "Paris", year: "2023", description: "Rainy Montmartre" },
  { src: "home-feed/girl-with-dogs-prohorivka.jpg", aspectRatio: horizontal, place: "Prokhorivka, Ukraine", year: "2021", description: "The Dog Lady" },
  { src: "noir-et-blanc/retro-car-bw.jpg", aspectRatio: horizontal, place: "Kunstpalast, Düsseldorf", year: "2024", description: "Flower in the Rearview" },
  { src: "alpine-escape/house-in-mountains-with-dog-murren.jpg", aspectRatio: horizontal, place: "Mürren, Switzerland", year: "2024", description: "Isn't it a dream house?" },
  { src: "home-feed/braun-leaves-lake-water-backdrop.jpg", aspectRatio: vertical, year: "2025" },
  { src: "home-feed/man-with-pipe-big-shot-coffee-paris-pentax17.jpg", aspectRatio: vertical, place: "Paris", year: "2024" },
  { src: "harman-phoenix/newspaper-on-the-chair.jpg", aspectRatio: horizontal, year: "2025", description: "Düsseldorfer" },
  { src: "home-feed/kyiv-velotrek-mural.jpg", aspectRatio: horizontal, year: "2020", description: "Kyiv Cycle Track" },
  { src: "jazzy-blues/plant-stature-amterdam-jazzy-blues.jpg", aspectRatio: vertical, place: "Amsterdam", year: "2024" },
  { src: "home-feed/guys-on-the-beach-italy.jpg", aspectRatio: horizontal, place: "Duna Verde, Italy", year: "2024" },
  { src: "home-feed/book-store-bath-market-uk.jpg", aspectRatio: vertical, place: "Bath Guildhall Market", year: "2025" },
  { src: "noir-et-blanc/artist-portrait-pencil-bw.jpg", aspectRatio: horizontal, year: "2024", description: "Artist’s Touch" },
  { src: "european-feel/brugges-city-center.jpg", aspectRatio: horizontal, place: "Belgium", year: "2024", description: "In Bruges" },
  { src: "home-feed/golden-hour-canal-venice-pentax17.jpg", aspectRatio: vertical, place: "Venice", year: "2024", description: "Golden hour" },
  { src: "harman-phoenix/girl-with-polaroid.jpg", aspectRatio: horizontal, place: "Ringstead Bay, UK", year: "2025", description: "Polaroid Girl" },
  { src: "alpine-escape/mount-reflection-in-lake-alps.jpg", aspectRatio: vertical, place: "Schilthorn, Switzerland", year: "2024", description: "Mirror-like surfaces on the way up" },
  { src: "home-feed/vanice-on-film.jpg", aspectRatio: vertical, place: "Venice", year: "2024" },
  { src: "home-feed/small-river-in-the-forest.jpg", aspectRatio: vertical, year: "2023" },
  { src: "jazzy-blues/white-cat-walking-jazzy-blues.jpg", aspectRatio: horizontal, place: "Amsterdam", year: "2024", description: "The White Cat" },
  { src: "home-feed/night-canal-boat-venice-pentax17.jpg", aspectRatio: vertical, place: "Venice", year: "2024" },
  { src: "home-feed/charity-shop-vinyl.jpg", aspectRatio: horizontal, place: "Royal Leamington Spa", year: "2025", description: "In search of treasures" },
  { src: "alpine-escape/mountain-lake-schilthorn.jpg", aspectRatio: vertical, place: "Schilthorn", year: "2024", description: "Mountain lake" },
  { src: "home-feed/kyiv-ghost-mural-podil.jpg", aspectRatio: horizontal, place: "Podil", year: "2022", description: "Ghost of Kyiv" },
  { src: "european-feel/view-from-bridge-brugges.jpg", aspectRatio: vertical, place: "Bruges", year: "2024", description: "So serene..." },
  { src: "home-feed/fall-leaves-and-sky.jpg", aspectRatio: vertical, year: "2023" },
  { src: "home-feed/sad-kids-in-the-forest-prohorivka.jpg", aspectRatio: horizontal, place: "Prokhorivka", year: "2020", description: "Sad Kids" },
  { src: "noir-et-blanc/old-tea-set-bw.jpg", aspectRatio: horizontal,  place: "Unna, Germany", year: "2024", description: "Vintage Tea Set" },
  { src: "home-feed/trash-cans.jpg", aspectRatio: vertical, place: "Royal Leamington Spa", year: "2025" },
  { src: "harman-phoenix/cows-on-the-hill.jpg", aspectRatio: horizontal, place: "Durdle Door, UK", year: "2025", description: "Cows on the Hill" },
  { src: "home-feed/cyclist-christmas-amsterdam-pentax17.jpg", aspectRatio: vertical, year: "2024", description: "Christmas in Amsterdam" },
  { src: "jazzy-blues/lady-smelling-roses.jpg", aspectRatio: horizontal, place: "Unna, Germany", year: "2024", description: "Anna" },
  { src: "european-feel/funiculaire-lyon-france.jpg", aspectRatio: vertical, place: "Lyon", year: "2025", description: "Up to Fourvière" },
  { src: "home-feed/china-town-london.jpg", aspectRatio: vertical, place: "London", year: "2025", description: "Chinatown" },
  { src: "home-feed/ruined-brigde-war-kyiv-region.jpg", aspectRatio: horizontal, place: "Irpin, Ukraine", year: "2022", description: "Ruined bridge" },
  { src: "home-feed/bike-corner-canals-amsterdam-pentax17.jpg", aspectRatio: vertical, place: "Amsterdam", year: "2024", description: "Around the corner..." },
  { src: "home-feed/newspapers-dusseldorfer.jpg", aspectRatio: vertical, year: "2024", description: "Düsseldorfer" },
  { src: "alpine-escape/alpine-cow.jpg", aspectRatio: horizontal, place: "Mürren", year: "2024", description: "The locals are very friendly here" },
  { src: "noir-et-blanc/window-rain-plant-bw.jpg", aspectRatio: horizontal, year: "2023", description: "Reflection" },
  { src: "european-feel/croix-rousse-lyon-france.jpg", aspectRatio: vertical, place: "Lyon", year: "2025", description: "Croix-Rousse" },
  { src: "jazzy-blues/flowers-in-focus-jazzy-blues.jpg", aspectRatio: horizontal, year: "2024" },
  { src: "home-feed/woman-making-hair-at-home.jpg", aspectRatio: vertical, place: "Kretinga, Lithuania", year: "2024" },
  { src: "home-feed/girl-in-the-woods.jpg", aspectRatio: horizontal, place: "Prokhorivka, Ukraine", year: "2020" },
  { src: "alpine-escape/cows-in-alps-murren.jpg", aspectRatio: vertical, place: "Switzerland", year: "2024", description: "Tinkle of bells..." },
  { src: "harman-phoenix/english-white-houses.jpg", aspectRatio: horizontal, place: "Portland, UK", year: "2025", description: "English White Houses" },
  { src: "home-feed/sheep-mother-and-baby-cinestill.jpg", aspectRatio: horizontal, place: "Wersten, Düsseldorf", year: "2023", description: "The Sheep Mother and Baby" },
  { src: "home-feed/purple-flowers.jpg", aspectRatio: horizontal, place: "Spivoche Pole, Kyiv", year: "2021" },
  { src: "harman-phoenix/lether-sheep-maastricht.jpg", aspectRatio: vertical, place: "Maastricht", year: "2025", description: "Sometimes photography is just about the composition, not the context." },
  { src: "home-feed/flowers-in-jars-munster.jpg", aspectRatio: vertical, place: "Münster", year: "2023", description: "Flower jars in winter light" },
  { src: "home-feed/notting-hill.jpg", aspectRatio: vertical, place: "Notting Hill", year: "2025" },
  { src: "jazzy-blues/flower-in-sunlight.jpg", aspectRatio: vertical, place: "Dortmund", year: "2023" },
  { src: "home-feed/vdnh-kyiv-tower.jpg", aspectRatio: vertical, place: "VDNKh, Kyiv", year: "2021", description: "Leftovers of soviet modernism" },
  { src: "home-feed/roesterei-vier-dusseldorf.jpg", aspectRatio: horizontal, place: "Rösterei VIER (RVTC), Düsseldorf", year: "2023" },
  { src: "harman-phoenix/portland-bill.jpg", aspectRatio: vertical, place: "Portland Bill Lighthouse", year: "2025" },
  { src: "european-feel/light-and-shadow-lyon.jpg", aspectRatio: horizontal, place: "Lyon", year: "2025", description: "Light & shadows" },
  { src: "home-feed/rooftop-monk-kretinga.jpg", aspectRatio: vertical, place: "Kretinga", year: "2024", description: "Bernardas" },
  { src: "alpine-escape/people-on-the-rock.jpg", aspectRatio: horizontal, place: "Schilthorn", year: "2024", description: "On top of the world" },
  { src: "home-feed/guy-portrait-kyiv-revolog.jpg", aspectRatio: vertical, place: "Bereznyaky, Kyiv", year: "2020", description: "Hore" },
  { src: "alpine-escape/wooden-houses-in-alps.jpg", aspectRatio: horizontal, place: "Lauterbrunnen, Switzerland", year: "2024" },
  { src: "home-feed/soho.jpg", aspectRatio: vertical, place: "London", year: "2025", description: "Soho" },
  { src: "home-feed/mother-and-daughter-revolog.jpg", aspectRatio: horizontal, place: "Bereznyaky, Kyiv", year: "2020" },
  { src: "home-feed/in-house-library.jpg", aspectRatio: horizontal, place: "Notting Hill", year: "2025", description: "Home Library" },
  { src: "home-feed/dog-in-the-car.jpg", aspectRatio: vertical, place: "ALDI - Car Park, Unna", year: "2025" },
  { src: "home-feed/reflection-lviv.jpg", aspectRatio: vertical, place: "Lviv", year: "2025", description: "The ability to reproduce energy and feel it beyond yourself" },
  { src: "jazzy-blues/rolls-roys-car.jpg", aspectRatio: horizontal, year: "2023" },
  { src: "noir-et-blanc/road-in-mist-bw.jpg", aspectRatio: vertical, year: "2025", description: "The road leading nowhere…" },
  { src: "home-feed/girl-in-munster.jpg", aspectRatio: vertical, place: "Münster", year: "2025", description: "Sister in town" },
  { src: "home-feed/hanging-clothes-lviv.jpg", aspectRatio: horizontal, place: "Lviv, Ukraine", year: "2025" },
  { src: "home-feed/smoking-girl-mural.jpg", aspectRatio: vertical, place: "Münster", year: "2025" },
  { src: "home-feed/durdle-door.jpg", aspectRatio: vertical, place: "UK", year: "2025", description: "Durdle Door" },
  { src: "home-feed/podil-kyiv-sunrise.jpg", aspectRatio: vertical, place: "Kyiv", year: "2025", description: "View on Kontraktova Square" },
  { src: "harman-phoenix/plain-sky-harman.jpg", aspectRatio: horizontal, place: "UK", year: "2025", description: "Flying over Birmingham" },
  { src: "home-feed/regent-street-lemington.jpg", aspectRatio: horizontal, place: "Royal Leamington Spa", year: "2025", description: "Turns out, London isn't the only place with a Regent Street" },
  { src: "european-feel/hanging-clothes-venice.jpg", aspectRatio: horizontal, place: "Venice", year: "2024" },
  { src: "alpine-escape/girl-smiling-on-schilthorn.jpg", aspectRatio: horizontal, place: "Schilthorn, Switzerland", year: "2024", description: "It's 5pm and we are still on the very top of the mountain..." },
  { src: "european-feel/canal-boats-old-venice.jpg", aspectRatio: vertical, place: "Venice, Italy", year: "2024" },
  { src: "home-feed/euston-station.jpg", aspectRatio: horizontal, place: "London", year: "2025", description: "Euston Station" },
  { src: "jazzy-blues/rolls-roys-car-mirror.jpg", aspectRatio: horizontal, year: "2023" },
  { src: "home-feed/coffee-with-friends.jpg", aspectRatio: vertical, place: "UK", year: "2025", description: "The people who make every journey unforgettable" },
  { src: "home-feed/boat-water-lake-geneva.jpg", aspectRatio: horizontal, place: "Geneva", year: "2025" },
  { src: "european-feel/barcelona-cathedral.jpg", aspectRatio: vertical, place: "Barcelona, Spain", year: "2025" },
  { src: "home-feed/lviv-tram-train-station.jpg", aspectRatio: horizontal, place: "Lviv Central Station", year: "2022" },
  { src: "home-feed/road-signs-mcdonalds-kfc.jpg", aspectRatio: vertical, place: "Kamen, Germany", year: "2026" },
  { src: "home-feed/pulpit-rock-portland.jpg", aspectRatio: vertical, place: "Portland", year: "2025", description: "Pulpit Rock" },
  { src: "home-feed/olives-festa-italiana-unna.jpg", aspectRatio: vertical, year: "2023", description: "Un(n)a Festa Italiana" },
  { src: "home-feed/a-horse-on-film.jpg", aspectRatio: vertical, place: "Germany", year: "2025", description: "I was amazed by how they take care of horses here..." },
  { src: "home-feed/amsterdam-locals.jpg", aspectRatio: vertical, place: "Amsterdam", year: "2026" },
  { src: "home-feed/amsterdam-tableware.jpg", aspectRatio: horizontal, place: "Amsterdam", year: "2026", description: "Tableware" },
  { src: "home-feed/disnayland-atractions-cart-farther-and-daughter.jpg", aspectRatio: vertical, place: "Paris", year: "2024", description: "Disnayland" },
  { src: "home-feed/berlin-street-bike-passing-by.jpg", aspectRatio: horizontal, place: "Berlin, Germany", year: "2024" },
  { src: "home-feed/cat-covered-in-blanket.jpg", aspectRatio: vertical, place: "Kretinga", year: "2024", description: "Gucci" },
  { src: "home-feed/cirmes-vibes-munster.jpg", aspectRatio: vertical, place: "Münster", year: "2025", description: "Cirmes Vibes" },
  { src: "home-feed/barcelona-morning-rush-hour.jpg", aspectRatio: horizontal, place: "Barcelona", year: "2025", description: "Morning Rush" },
  { src: "home-feed/dog-im-amsterdam.jpg", aspectRatio: vertical, place: "Amsterdam", year: "2026" },
  { src: "home-feed/dusseldorf-turm-harman.jpg", aspectRatio: vertical, year: "2026", description: "Rhine Tower Düsseldorf" },
  { src: "home-feed/gertrudes-painting-amsterdam-canals-studio.jpg", aspectRatio: horizontal, place: "Amsterdam", year: "2023", description: "Gertrud D Galleries" },
  { src: "alpine-escape/girl-hiking-up-the-mountain.jpg", aspectRatio: vertical, place: "Lauterbrunnen, Switzerland", year: "2024" },
  { src: "home-feed/girl-pumpkin-head-playing-ps.jpg", aspectRatio: horizontal, year: "2025", description: "Halloween Fortnite Round" },
  { src: "home-feed/guys-on-the-boat-amsterdam.jpg", aspectRatio: horizontal, place: "Amsterdam", year: "2026" },
  { src: "home-feed/indian-village-in-lithuania.jpg", aspectRatio: horizontal, place: "Lithuania", year: "2024", description: "Vinetu Kaimas" },
  { src: "home-feed/japanese-food.jpg", aspectRatio: vertical, year: "2023", description: "Little Tokyo, Düsseldorf's Japanese quarter" },
  { src: "home-feed/kochem-castle.jpg", aspectRatio: horizontal, place: "Cochem", year: "2023", description: "Reichsburg Castle" },
  { src: "home-feed/love-harman.jpg", aspectRatio: vertical, place: "Düsseldorf", year: "2025", description: "Love" },
  { src: "home-feed/netherlands-boat-amsterdam.jpg", aspectRatio: vertical, place: "Amsterdam", year: "2026" },
  { src: "home-feed/old-man-sitting-at-the-caffe.jpg", aspectRatio: horizontal, place: "Bath, UK", year: "2025" },
  { src: "home-feed/rhine-sunset-harman.jpg", aspectRatio: horizontal, year: "2026", description: "Sunset Over Rheine" },
  { src: "home-feed/street-autumn-bike-leaves.jpg", aspectRatio: vertical, place: "Unna", year: "2023", description: "The Fall" },
  { src: "home-feed/view-from-the-bus-front-window-london.jpg", aspectRatio: vertical, place: "London, UK", year: "2026" },
  { src: "home-feed/young-couple.jpg", aspectRatio: horizontal, place: "Lviv", year: "2025", description: "<3" },
  { src: "alpine-escape/river-flowing-to-the-mountains.jpg", aspectRatio: horizontal, place: "Switzerland", year: "2024" },
  { src: "dorset/feet-in-the-grass-hill-view.jpg", aspectRatio: vertical, year: "2025", description: "Working from home this is all we can dream of..." },
  { src: "jazzy-blues/stone-lion-statue-jazzy-blues.jpg", aspectRatio: vertical, place: "Den Haag, Netherlands", year: "2026" },
  { src: "dorset/rolling-fields-countryside.jpg", aspectRatio: horizontal, place: "Dorset", year: "2025" },
  { src: "alpine-escape/lake-thun-mountain-view.jpg", aspectRatio: horizontal, place: "Like Thun, Switzerland", year: "2024" },
  { src: "dorset/rocky-cliff-over-the-sea.jpg", aspectRatio: vertical, place: "Lulworth Cove", year: "2025" },
  { src: "home-feed/vintage-teacups-on-the-table.jpg", aspectRatio: vertical, place: "Alantos dvaras, Lietuva", year: "2026" },
  { src: "alpine-escape/cleared-forest-tree-stumps.jpg", aspectRatio: vertical, place: "Niederhorn, Switzerland", year: "2024" },
  { src: "alpine-escape/snowy-mountains-over-pine-trees.jpg", aspectRatio: horizontal, place: "Lauterbrunnen, Switzerland", year: "2024" },
  { src: "alpine-escape/hiker-on-trail-below-glacier.jpg", aspectRatio: vertical, place: "Lauterbrunnen, Switzerland", year: "2024" },
  { src: "home-feed/water-lilies-in-sunlight.jpg", aspectRatio: vertical, place: "Lukštas, Lithuania", year: "2026" },
  { src: "home-feed/beach-houses-in-the-dunes.jpg", aspectRatio: horizontal, place: "Strand Noordduine Domburg, Zeeland, Netherlands", year: "2026" },
  { src: "dorset/portland-bill-lighthouse.jpg", aspectRatio: vertical, place: "UK", year: "2025", description: "Portland Bill Lighthouse" },
  { src: "dorset/pebble-beach-at-sunset.jpg", aspectRatio: vertical, year: "2025", description: "Last morning on the southern rocky coast" },
  { src: "home-feed/marble-statue-in-the-dark.jpg", aspectRatio: vertical, place: "Zeeuws Museum, Middelburg", year: "2026" },
  { src: "home-feed/woman-training-dog-on-city-street.jpg", aspectRatio: vertical, place: "Utrecht, Netherlands", year: "2026" },
  { src: "harman-phoenix/footprints-in-the-snow-harman.jpg", aspectRatio: vertical, year: "2025", description: "Footprints" },
  { src: "alpine-escape/wildflower-meadow-alpine-valley.jpg", aspectRatio: vertical, place: "Switzerland", year: "2024" },
  { src: "noir-et-blanc/foggy-sunrise-on-the-road-bw.jpg", aspectRatio: horizontal, place: "Germany", year: "2025", description: "Winter Sunset in the Mist" },
  { src: "jazzy-blues/roses-close-up-jazzy-blues.jpg", aspectRatio: vertical, year: "2026" },
  { src: "home-feed/pine-branches-japanese-garden.jpg", aspectRatio: vertical, place: "Japanese Garden, Kretingos rajone, Lithuania", year: "2026" },
  { src: "alpine-escape/camping-tents-under-the-mountains.jpg", aspectRatio: horizontal, place: "Switzerland", year: "2024", description: "Our first night at Camping Breithorn" },
  { src: "alpine-escape/waterfall-on-the-cliff.jpg", aspectRatio: vertical, year: "2024", description: "Waterfall on the cliff" },
  { src: "alpine-escape/pink-flowers-and-snowy-peaks.jpg", aspectRatio: horizontal, place: "Switzerland", year: "2024" },
  { src: "jazzy-blues/church-through-trees-jazzy-blues.jpg", aspectRatio: vertical, place: "Unna", year: "2026" },
  { src: "jazzy-blues/man-crossing-amsterdam-street-jazzy-blues.jpg", aspectRatio: vertical, place: "Den Haag, Netherlands", year: "2026" },
  { src: "dorset/white-cliffs-and-pebble-beach.jpg", aspectRatio: vertical, year: "2025", description: "The Cliffs" },
  { src: "home-feed/town-view-through-keyhole-window.jpg", aspectRatio: vertical, place: "Burg Altena, Germany", year: "2026" },
  { src: "noir-et-blanc/girl-in-the-car-portrait-bw.jpg", aspectRatio: horizontal, place: "Hamm, Germany", year: "2025" },
  { src: "home-feed/lone-pine-tree-japanese-garden.jpg", aspectRatio: vertical, place: "Japanese Garden, Kretingos rajone, Lithuania", year: "2026" },
  { src: "dorset/lobster-pot-cafe.jpg", aspectRatio: horizontal, year: "2025", description: "Lobster Pot" },
  { src: "harman-phoenix/berlin-tv-tower-cathedral-harman.jpg", aspectRatio: vertical, place: "Berlin, Germany", year: "2025" },
  { src: "dorset/english-white-houses.jpg", aspectRatio: horizontal, place: "Portland, UK", year: "2025", description: "English White Houses" },
  { src: "jazzy-blues/fallen-road-signs-jazzy-blues.jpg", aspectRatio: vertical, place: "Unna, Germany", year: "2026", },
  { src: "home-feed/row-of-beach-lodges.jpg", aspectRatio: horizontal, place: "Strand Noordduine Domburg, Zeeland, Netherlands", year: "2026", description: "Beach Groynes" },
  { src: "dorset/wet-pebbles-and-sea-foam.jpg", aspectRatio: horizontal, year: "2025", description: "Wet Pebbles and Sea Foam" },
  { src: "home-feed/person-sitting-by-brick-wall-in-sunlight.jpg", aspectRatio: horizontal },
  { src: "alpine-escape/hikers-walking-to-the-mountain.jpg", aspectRatio: vertical, place: "Switzerland", year: "2024" },
  { src: "jazzy-blues/horse-statue-against-sky-jazzy-blues.jpg", aspectRatio: vertical, year: "2026" },
  { src: "dorset/girl-in-cap-looking-at-the-sea.jpg", aspectRatio: horizontal, year: "2025" },
  { src: "alpine-escape/girl-jumping-in-the-fog.jpg", aspectRatio: horizontal, place: "Mount Niederhorn, Switzerland", year: "2024", description: "Windy" },
  { src: "noir-et-blanc/misty-forest-road-bw.jpg", aspectRatio: horizontal, year: "2025", description: "Misty Forest Road" },
  { src: "alpine-escape/snowy-peaks-over-the-valley.jpg", aspectRatio: vertical, place: "Mürren, Switzerland", year: "2024" },
  { src: "dorset/portland-bill-lighthouse-and-houses.jpg", aspectRatio: vertical, place: "Portland", year: "2025" },
  { src: "home-feed/woman-in-red-jacket-japanese-garden.jpg", aspectRatio: vertical, place: "Japanese Garden, Kretingos rajone", year: "2026", description: "Birutė" },
  { src: "dorset/rocky-shore-and-sea.jpg", aspectRatio: vertical, year: "2025" },
  { src: "alpine-escape/friends-on-bench-mountain-view.jpg", aspectRatio: horizontal, place: "Switzerland", year: "2024", description: "Enjoying the view after a long hike..." },
  { src: "harman-phoenix/german-shepherd-with-toy-harman.jpg", aspectRatio: vertical, place: "Amsterdam", year: "2025"},
  { src: "alpine-escape/village-on-green-hills.jpg", aspectRatio: horizontal, place: "Switzerland", year: "2024" },
  { src: "home-feed/beach-huts-van-drawing.jpg", aspectRatio: horizontal, place: "Strand Noordduine Domburg, Zeeland, Netherlands", year: "2026", description: "Beach Huts" },
  { src: "dorset/camping-breakfast-on-the-grass.jpg", aspectRatio: vertical, place: "Dorset, UK", year: "2025", description: "Camping Ringstead Bay" },
  { src: "dorset/waves-on-the-rocky-shore.jpg", aspectRatio: vertical, place: "Portland", year: "2025", description: "Waves on the Rocky Shore" },
  { src: "home-feed/white-beach-house-on-stilts.jpg", aspectRatio: vertical, place: "Strand Noordduine Domburg, Zeeland, Netherlands", year: "2026", description: "White Beach House on Stilts" },
  { src: "dorset/girl-with-polaroid.jpg", aspectRatio: horizontal, place: "Ringstead Bay, UK", year: "2025", description: "Polaroid Girl" },
  { src: "jazzy-blues/seagulls-on-the-beach-jazzy-blues.jpg", aspectRatio: horizontal, place: "Den Haag, Netherlands", year: "2026", description: "Seagulls on the City Beach" },
  { src: "home-feed/golden-light-in-the-forest.jpg", aspectRatio: vertical, place: "Netherlands", year: "2026", description: "Golden Light in the Forest, Best Bike Rride ever" },
  { src: "dorset/durdle-door-arch.jpg", aspectRatio: horizontal, place: "Durdle Door", year: "2025" },
  { src: "alpine-escape/village-on-lake-thun.jpg", aspectRatio: horizontal, place: "Switzerland", year: "2024" },
  { src: "dorset/lulworth-cove.jpg", aspectRatio: vertical, year: "2025", description: "Lulworth Cove" },
  { src: "dorset/lighthouse-and-rocks-portland.jpg", aspectRatio: horizontal, place: "Portland, UK", year: "2025" },
  { src: "harman-phoenix/snowy-pine-branches-harman.jpg", aspectRatio: horizontal, year: "2026"},
  { src: "jazzy-blues/unna-konigsborn-jazzy-blues.jpg", aspectRatio: vertical, place: "Kurpark Königsborn ", year: "2026", description: "Windpumpen-Rundturm am Friedrichsborn" },
  { src: "home-feed/gardener-pruning-pine-on-ladder.jpg", aspectRatio: vertical, place: "Japanese Garden, Kretingos rajone, Lithuania", year: "2026", description: "Pruning the Pine" },
  { src: "alpine-escape/friends-selfie-in-the-alps.jpg", aspectRatio: horizontal, place: "Switzerland", year: "2024", description: "Take your friends on a journey!" },
  { src: "home-feed/boy-jumping-into-lake.jpg", aspectRatio: horizontal, place: "Lukštas Lake, Lithuania", year: "2026", description: "Summer vibes" },
  { src: "dorset/chalk-cliff-and-sea.jpg", aspectRatio: horizontal, place: "Dorset, UK", year: "2025" },
  { src: "home-feed/rainbow-over-pine-tree.jpg", aspectRatio: vertical, place: "Lukštas Sodyba, Lithuania", year: "2026", description: "Rainbow over the Pine Tree" },
  { src: "dorset/portland-bill.jpg", aspectRatio: vertical, place: "UK", year: "2025", description: "Portland Bill Lighthouse" },
  { src: "home-feed/boy-passing-red-door.jpg", aspectRatio: horizontal, place: "Harderwijk, Netherlands", year: "2026" },
  { src: "home-feed/hand-touching-glass-ukrainian-text.jpg", aspectRatio: horizontal, place: "Užupis, Vilnius, Lithuania", year: "2026", description: "Everyone has a right to love." },
  { src: "jazzy-blues/hydrangeas-and-bike-jazzy-blues.jpg", aspectRatio: vertical, place: "Den Haag", year: "2026", description: "Dutch houses are always so welcoming!" },
  { src: "jazzy-blues/street-motion-blur-jazzy-blues.jpg", aspectRatio: horizontal, place: "Düsseldorf, Germany", year: "2026" },
  { src: "harman-phoenix/cyclist-in-sunlit-street.jpg", aspectRatio: vertical, place: "Berlin-Kreuzberg", year: "2025" },
  { src: "home-feed/kei-truck-japanese-garden.jpg", aspectRatio: horizontal, place: "Japanese Garden, Kretingos rajone, Lithuania", year: "2026", description: "Kei Truck" },
  { src: "jazzy-blues/white-flowers-jazzy-blues.jpg", aspectRatio: vertical, year: "2026" },
  { src: "noir-et-blanc/foggy-road-with-bare-trees-bw.jpg", aspectRatio: horizontal, year: "2025" },
  { src: "alpine-escape/friends-at-alpkase-cheese-shop.jpg", aspectRatio: vertical, place: "Switzerland", year: "2024", description: "By the end of our 26km hike we found Alpkäse Cheese Shop... we were literally starving." },
  { src: "home-feed/girl-peeking-into-stone-ring.jpg", aspectRatio: vertical, place: "Užupis, Vilnius, Lithuania", year: "2026" },
  { src: "harman-phoenix/holly-with-snow-harman.jpg", aspectRatio: vertical, year: "2026", description: "Holly" },
  { src: "dorset/rocky-shore-pulpit-rock.jpg", aspectRatio: vertical, year: "2025", description: "Pulpit Rock" },
  { src: "harman-phoenix/toy-pram-under-road-sign-harman.jpg", aspectRatio: vertical, place: "Unna", year: "2026"},
  { src: "harman-phoenix/can-in-the-snow-harman.jpg", aspectRatio: horizontal, year: "2026", description: "Pringles" },
  { src: "alpine-escape/snowy-peak-behind-pine-forest.jpg", aspectRatio: horizontal, place: "Switzerland", year: "2024" },
  { src: "dorset/cows-on-the-hill.jpg", aspectRatio: horizontal, place: "Durdle Door, UK", year: "2025", description: "Cows on the Hill" },
  { src: "jazzy-blues/blurred-flowers-jazzy-blues.jpg", aspectRatio: vertical, year: "2026", description: "Best Photo of the Year" },
  { src: "dorset/rocky-cove-coastline.jpg", aspectRatio: vertical, year: "2025", description: "I love these Ultramax colors very much.." },
  { src: "home-feed/sandy-path-through-heathland.jpg", aspectRatio: horizontal, place: "Ermelosche Heide, Netherlands", year: "2026" },
  { src: "dorset/rock-silhouette-against-sky.jpg", aspectRatio: horizontal, place: "Pulpit Rock", year: "2025", description: "Chilling on a giant rock" },
  { src: "jazzy-blues/park-gazebo-jazzy-blues.jpg", aspectRatio: vertical, year: "2026", description: "Der Monopteros im Kurpark Königsborn" },
  { src: "home-feed/horse-riders-on-the-beach.jpg", aspectRatio: horizontal, place: "Zeeland", year: "2026", description: "You can tell it's Zeeland by a single picture." },
  { src: "home-feed/rowing-boat-under-trees-by-lake.jpg", aspectRatio: vertical, place: "Lukštas Lake, Lithuania", year: "2026" },
];

/** The unified Overview feed. Every photo, in the order declared above. */
export const homeFeed = photos;

/** Slugs of the 5 collections that remain browsable under `/collections`. */
export const keptCollectionSlugs = ["noir-et-blanc", "alpine-escape", "european-feel", "dorset", "jazzy-blues", "harman-phoenix"] as const;
export type CollectionSlug = (typeof keptCollectionSlugs)[number];

/**
 * Collection name/description plus an ORDERED list of `Photo.src` keys. The
 * order here is the collection's own — deliberately not the feed's, since the
 * first entry is both the collection's cover on `/collections` and the frame
 * the collection page's deal-out animation starts from.
 */
interface CollectionData {
  name: string;
  /**
   * The blurb printed under the collection's name. Written for someone already
   * looking at the photographs — it can be a quote, a fragment, an ellipsis.
   */
  description: string;
  /**
   * The `<meta name="description">` / `og:description` for this collection's
   * page. Deliberately NOT `description`: a search result is read by someone
   * who has not seen the page and is deciding whether to click, so it has to
   * say plainly what the photographs are of, where, when and on what stock.
   * The on-page blurb is the wrong tool for that — "Anyone who keeps the
   * ability to see beauty never grows old" is a fine thing to read above the
   * grid and a useless thing to find in Google.
   *
   * Keep these ~150 characters: Google truncates the snippet near 155 on
   * desktop and shorter on mobile, so the first half must carry the meaning.
   */
  metaDescription: string;
  photos: string[];
}

const collectionsData: Record<CollectionSlug, CollectionData> = {
  "noir-et-blanc": {
    name: "Noir et Blanc",
    description: "Fragments of everyday life and small adventures.",
    metaDescription: "Black and white film photography by Kristina Bekher — misty winter roads, a vintage tea set and quiet street portraits shot in Germany, 2023–2025.",
    photos: [
      "noir-et-blanc/road-in-mist-bw.jpg",
      "noir-et-blanc/mohnesee-in-winter-bw.jpg",
      "noir-et-blanc/artist-portrait-pencil-bw.jpg",
      "noir-et-blanc/foggy-road-with-bare-trees-bw.jpg",
      "noir-et-blanc/window-rain-plant-bw.jpg",
      "noir-et-blanc/old-tea-set-bw.jpg",
      "noir-et-blanc/misty-forest-road-bw.jpg",
      "noir-et-blanc/girl-in-the-car-portrait-bw.jpg",
      "noir-et-blanc/retro-car-bw.jpg",
      "noir-et-blanc/foggy-sunrise-on-the-road-bw.jpg",
    ],
  },
  "alpine-escape": {
    name: "Alpine Escape",
    description: "26 kilometers, 2,970 meters, and memories to last a lifetime. This collection documents a trip through the Lauterbrunnen Valley, centered around the hike up Mount Schilthorn.",
    metaDescription: "Film photographs from Switzerland’s Lauterbrunnen Valley and the hike up Mount Schilthorn — Mürren, Lake Thun and 2,970 metres of Alps, shot in 2024.",
    photos: [
      "alpine-escape/girl-smiling-on-schilthorn.jpg",
      "alpine-escape/cows-in-alps-murren.jpg",
      "alpine-escape/house-in-mountains-with-dog-murren.jpg",
      "alpine-escape/mount-reflection-in-lake-alps.jpg",
      "alpine-escape/mountain-lake-schilthorn.jpg",
      "alpine-escape/alpine-cow.jpg",
      "alpine-escape/girl-hiking-up-the-mountain.jpg",
      "alpine-escape/people-on-the-rock.jpg",
      "alpine-escape/wooden-houses-in-alps.jpg",
      "alpine-escape/duck-on-fallen-tree-thun-lake.jpg",
      "alpine-escape/camping-tents-under-the-mountains.jpg",
      "alpine-escape/friends-at-alpkase-cheese-shop.jpg",
      "alpine-escape/snowy-peak-behind-pine-forest.jpg",
      "alpine-escape/friends-on-bench-mountain-view.jpg",
      "alpine-escape/hiker-on-trail-below-glacier.jpg",
      "alpine-escape/friends-selfie-in-the-alps.jpg",
      "alpine-escape/girl-jumping-in-the-fog.jpg",
      "alpine-escape/hikers-walking-to-the-mountain.jpg",
      "alpine-escape/cleared-forest-tree-stumps.jpg",
      "alpine-escape/lake-thun-mountain-view.jpg",
      "alpine-escape/pink-flowers-and-snowy-peaks.jpg",
      "alpine-escape/river-flowing-to-the-mountains.jpg",
      "alpine-escape/snowy-mountains-over-pine-trees.jpg",
      "alpine-escape/snowy-peaks-over-the-valley.jpg",
      "alpine-escape/village-on-green-hills.jpg",
      "alpine-escape/waterfall-on-the-cliff.jpg",
      "alpine-escape/village-on-lake-thun.jpg",
      "alpine-escape/wildflower-meadow-alpine-valley.jpg",
    ],
  },
  "european-feel": {
    name: "European Feel",
    description: "“Anyone who keeps the ability to see beauty never grows old.“ — Franz Kafka",
    metaDescription: "Film photography from Paris, Lyon, Venice, Bruges, Barcelona, Malaga and Amsterdam — European streets, canals and rooftops by Kristina Bekher, 2023–2025.",
    photos: [
      "european-feel/galeries-lafayette-paris.jpg",
      "european-feel/montmartre-rain-street-paris.jpg",
      "european-feel/rainy-sky-paris-city-center.jpg",
      "european-feel/brugges-city-center.jpg",
      "home-feed/vanice-on-film.jpg",
      "european-feel/view-from-bridge-brugges.jpg",
      "european-feel/funiculaire-lyon-france.jpg",
      "european-feel/croix-rousse-lyon-france.jpg",
      "european-feel/light-and-shadow-lyon.jpg",
      "home-feed/barcelona-morning-rush-hour.jpg",
      "european-feel/lyon-street-in-shadow.jpg",
      "european-feel/hanging-clothes-venice.jpg",
      "home-feed/bike-corner-canals-amsterdam-pentax17.jpg",
      "european-feel/canal-boats-old-venice.jpg",
      "european-feel/venice-first-impression.jpg",
      "european-feel/barcelona-cathedral.jpg",
      "european-feel/hanging-clothes-between-houses-venice.jpg",
      "european-feel/malaga-view-from-the-top.jpg",
      "european-feel/malaga-cathedral.jpg",
      "european-feel/paris-city-bike-french-flag.jpg",
    ],
  },
  "dorset": {
    name: "Dorset",
    description: "Photographs from Dorset, on England's southern coast, shot on Harman Phoenix II and Kodak Ultramax. Chalk cliffs, coves and open skies, seen through two very different films: Phoenix with its raw, moody grain and Ultramax with its bright color.",
    metaDescription: "Film photography of Dorset, UK by Kristina Bekher. Coastal landscapes shot on Harman Phoenix II and Kodak Ultramax, 2025",
    photos: [
      "dorset/cows-on-the-hill.jpg",
      "dorset/portland-bill.jpg",
      "dorset/girl-with-polaroid.jpg",
      "dorset/english-white-houses.jpg",
      "dorset/white-cliffs-and-pebble-beach.jpg",
      "dorset/chalk-cliff-and-sea.jpg",
      "dorset/rocky-cove-coastline.jpg",
      "dorset/durdle-door-arch.jpg",
      "dorset/camping-breakfast-on-the-grass.jpg",
      "dorset/girl-in-cap-looking-at-the-sea.jpg",
      "dorset/feet-in-the-grass-hill-view.jpg",
      "dorset/rocky-cliff-over-the-sea.jpg",
      "dorset/portland-bill-lighthouse-and-houses.jpg",
      "dorset/rocky-shore-pulpit-rock.jpg",
      "dorset/lulworth-cove.jpg",
      "dorset/rolling-fields-countryside.jpg",
      "dorset/waves-on-the-rocky-shore.jpg",
      "dorset/rock-silhouette-against-sky.jpg",
      "dorset/portland-bill-lighthouse.jpg",
      "dorset/lobster-pot-cafe.jpg",
      "dorset/rocky-shore-and-sea.jpg",
      "dorset/wet-pebbles-and-sea-foam.jpg",
      "dorset/pebble-beach-at-sunset.jpg",
      "dorset/lighthouse-and-rocks-portland.jpg", 
    ],
  },
  "jazzy-blues": {
    name: "Jazzy Blues",
    description: "Years of experimenting with expired ISO 25 film, in a few frames...",
    metaDescription: "Expired ISO 25 film photography by Kristina Bekher — years of experiments with blue-shifted, low-ISO stock, shot in Germany and Amsterdam, 2023–2024.",
    photos: [
      "jazzy-blues/design-books-jazzy-blues.jpg",
      "jazzy-blues/jazzy-blues-chamomile.jpg",
      "jazzy-blues/blurred-flowers-jazzy-blues.jpg",
      "jazzy-blues/rolls-roys-car-mirror.jpg",
      "jazzy-blues/lady-smelling-roses.jpg",
      "jazzy-blues/horse-statue-against-sky-jazzy-blues.jpg",
      "jazzy-blues/rolls-roys-car.jpg",
      "jazzy-blues/white-cat-walking-jazzy-blues.jpg",
      "jazzy-blues/plant-stature-amterdam-jazzy-blues.jpg",
      "jazzy-blues/flowers-in-focus-jazzy-blues.jpg",
      "jazzy-blues/man-crossing-amsterdam-street-jazzy-blues.jpg",
      "jazzy-blues/flower-in-sunlight.jpg",
      "jazzy-blues/fallen-road-signs-jazzy-blues.jpg",
      "jazzy-blues/stone-lion-statue-jazzy-blues.jpg",
      "jazzy-blues/hydrangeas-and-bike-jazzy-blues.jpg",
      "jazzy-blues/park-gazebo-jazzy-blues.jpg",
      "jazzy-blues/roses-close-up-jazzy-blues.jpg",
      "jazzy-blues/church-through-trees-jazzy-blues.jpg",
      "jazzy-blues/unna-konigsborn-jazzy-blues.jpg",
      "jazzy-blues/seagulls-on-the-beach-jazzy-blues.jpg",
      "jazzy-blues/street-motion-blur-jazzy-blues.jpg",
      "jazzy-blues/white-flowers-jazzy-blues.jpg",
    ],
  },
  "harman-phoenix": {
    name: "Harman Phoenix",
    description: "Exploring the high-contrast world of Harman Phoenix: burning reds and dreamy blue tones...",
    metaDescription: "Harman Phoenix film photos by Kristina Bekher — the stock’s burning reds and blue casts, shot across the UK, Germany and the Netherlands in 2025–2026.",
    photos: [
      "harman-phoenix/whaet-filed-harman.jpg",
      "home-feed/kfc-road-sign-harman.jpg",
      "harman-phoenix/berlin-museum-stature.jpg",
      "harman-phoenix/plain-sky-harman.jpg",
      "home-feed/road-signs-mcdonalds-kfc.jpg",
      "home-feed/old-man-sitting-at-the-caffe.jpg",
      "home-feed/dusseldorf-turm-harman.jpg",
      "home-feed/rhine-sunset-harman.jpg",
      "harman-phoenix/newspaper-on-the-chair.jpg",
      "harman-phoenix/holly-with-snow-harman.jpg",
      "harman-phoenix/lether-sheep-maastricht.jpg",
      "harman-phoenix/snowy-pine-branches-harman.jpg",
      "harman-phoenix/berlin-tv-tower-cathedral-harman.jpg",
      "harman-phoenix/can-in-the-snow-harman.jpg",
      "harman-phoenix/cyclist-in-sunlit-street.jpg",
      "harman-phoenix/german-shepherd-with-toy-harman.jpg",
      "harman-phoenix/toy-pram-under-road-sign-harman.jpg",
      "harman-phoenix/footprints-in-the-snow-harman.jpg",
      "home-feed/love-harman.jpg",
    ],
  },
};

export interface Gallery {
  id: string;
  name: string;
  /** Printed under the name on the page. */
  description: string;
  /** `<meta name="description">` / `og:description` — see `CollectionData`. */
  metaDescription: string;
  photos: Photo[];
}

const photosBySrc = new Map(photos.map((photo) => [photo.src, photo]));

/**
 * Collections with their `src` keys resolved to the real `Photo` records.
 * Built once at module load; an unknown key is a typo that would otherwise
 * render as a broken tile, so it throws here instead.
 */
export const galleriesData: Record<CollectionSlug, Gallery> = Object.fromEntries(
  keptCollectionSlugs.map((slug) => {
    const { name, description, metaDescription, photos: srcs } = collectionsData[slug];
    return [
      slug,
      {
        id: slug,
        name,
        description,
        metaDescription,
        photos: srcs.map((src) => {
          const photo = photosBySrc.get(src);
          if (!photo) {
            throw new Error(`Collection "${slug}" lists "${src}", which is not in \`photos\`.`);
          }
          return photo;
        }),
      },
    ];
  })
) as Record<CollectionSlug, Gallery>;
