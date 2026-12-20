// ============================================================
// INVENTORY DATA
// Add one object per item. Only id, name and type are required.
//
//   id          unique, lowercase, no spaces (used in the page link)
//   name        display name
//   type        which section it goes in: "Computer", "Laptop", "Audio",
//               "Part", "Keyboard", "Mouse", "Console", "Game", "Tool" or "Book"
//   specs       one-line summary shown on the inventory list
//   images      pictures, first one is shown on the inventory card:
//               ["images/inventory/main-desktop-1.webp", "images/inventory/main-desktop-2.webp"]
//               (leave empty to show an icon instead)
//   released    when the product came out, as text, e.g. "May 2022"
//   seller      where you bought it, e.g. "Lenovo Canada (bought directly from Lenovo)"
//   purchased   date you bought it, as "YYYY-MM-DD"
//   price       shown as a receipt in the Purchase section (leave out to hide):
//               { retail: 1899, paid: 950, tax: 123.50, taxName: "HST" }
//               retail = original price, paid = what you paid before tax,
//               tax = tax amount, shipping = shipping cost,
//               currency = what you paid in if not CAD, e.g. "USD";
//               discount, tax rate and total are worked out
//   rates       exchange rates on the purchase date, CAD per 1 unit of each
//               currency, e.g. { USD: 1.2908, EUR: 1.3142 }
//               Look up a date at https://www.bankofcanada.ca/rates/exchange/daily-exchange-rates/
//   ratesDate   date the rates are from, if not the purchase date (e.g. a weekend)
//   modifications  list of changes made since buying it
//   condition   current state of the item, shown in its own section:
//               { rating: "Like New", notes: "Used, but no marks or wear." }
//               rating: "New", "Like New", "Good", "Fair", "Poor" or "Broken"
//   description text for the item page; a blank line starts a new paragraph
//               (leave empty to hide the Description section)
//   details     extra rows for the item page's spec table
//   manuals     PDFs you can view on the item page:
//               { title: "User Manual", file: "manuals/main-desktop/manual.pdf" }
// ============================================================
const inventory = [
    {
        id: "main-desktop",
        name: "Main Desktop",
        type: "Computer",
        specs: "Ryzen 9 5950X / RTX 3090 / 32GB",
        images: [],
        released: "RTX 3090: September 2020 \u00b7 Ryzen 9 5950X: November 2020",
        seller: "iBUYPOWER (prebuilt, bought directly from iBUYPOWER)",
        purchased: "2021-04-17",
        price: { currency: "USD", paid: 3999.00, shipping: 34.00 },
        // Bank of Canada daily rates (CAD per 1 unit); Apr 17, 2021 was a
        // Saturday, so these are from the business day before
        rates: { USD: 1.2503, EUR: 1.4979 },
        ratesDate: "2021-04-16",
        condition: {
            rating: "Good",
            notes: "Well maintained.",
        },
        description: "Bought in April 2021 as an iBUYPOWER prebuilt (Creator RDY LCMRG202). At the time, the crypto mining boom made graphics cards very hard to get on their own, so buying a prebuilt was one of the few realistic ways to get an RTX 3090.",
        modifications: [
            "Replaced the original iBUYPOWER 360mm RGB liquid cooler with a Lian Li Galahad II Trinity Performance 360 AIO.",
            "Replaced the motherboard with the same model (Gigabyte X570 AORUS ELITE WIFI), which meant rebuilding most of the system.",
        ],
        details: {
            "Model": "iBUYPOWER Creator RDY LCMRG202",
            "CPU": "AMD Ryzen 9 5950X (16 cores / 32 threads, 3.4GHz base / 4.9GHz boost, 64MB L3)",
            "CPU Cooler": "Lian Li Galahad II Trinity Performance 360 AIO",
            "GPU": "NVIDIA GeForce RTX 3090 (24GB GDDR6X)",
            "Memory": "32GB (2 x 16GB) DDR4-3200",
            "Storage": "1TB WD Black M.2 NVMe SSD + 2TB Seagate HDD",
            "Motherboard": "Gigabyte X570 AORUS ELITE WIFI",
            "Power Supply": "Corsair RM850 850W, 80 PLUS Gold, fully modular",
            "Case": "Lian Li LANCOOL II Mesh RGB (tempered glass)",
        },
        manuals: [],
    },
    {
        id: "thinkpad-t14s-gen3",
        name: "ThinkPad T14s Gen 3",
        type: "Laptop",
        specs: "Ryzen 7 PRO 6850U / Radeon 680M / 16GB",
        images: [
            "images/inventory/thinkpad-t14s-gen3-1.webp",
        ],
        released: "Announced February 2022 (MWC 2022), on sale May 2022",
        seller: "Lenovo Canada (bought directly from Lenovo)",
        purchased: "2022-08-15",
        price: { retail: 3539.00, paid: 1698.72, tax: 220.83, taxName: "HST" },
        // Bank of Canada daily rates on the purchase date (CAD per 1 unit)
        rates: { USD: 1.2908, EUR: 1.3142 },
        condition: {
            rating: "Like New",
            notes: "Used, but in like-new condition.",
        },
        description: "",
        details: {
            "Model": "Lenovo ThinkPad T14s Gen 3 (AMD)",
            "CPU": "AMD Ryzen 7 PRO 6850U (8 cores / 16 threads, 2.7GHz base / 4.7GHz boost, 16MB L3)",
            "GPU": "AMD Radeon 680M (integrated, 1GB VRAM)",
            "Memory": "16GB LPDDR5-6400 (soldered)",
            "Display": "14\" WUXGA (1920x1200) IPS, 400 nits, anti-glare, 16:10, 800:1, 100% sRGB, 85\u00b0 viewing angles, low power, Eyesafe Certified",
            "Power Supply": "65W USB-C",
        },
        manuals: [
            { title: "Spec Sheet (Lenovo PSREF)", file: "manuals/thinkpad-t14s-gen3/spec-sheet.pdf" },
        ],
    },
];

// Currency used to show prices (a currency code, e.g. "USD", "CAD", "EUR")
const inventoryCurrency = "CAD";

// e.g. "$3,539.00 CAD", "$2,741.71 USD", "€2,692.89 EUR", so the currency is never ambiguous
function inventoryMoney(amount, currency = inventoryCurrency) {
    const locale = { CAD: "en-CA", USD: "en-US", EUR: "en-IE", GBP: "en-GB" }[currency] || "en-CA";
    return new Intl.NumberFormat(locale, { style: "currency", currency }).format(amount) + " " + currency;
}

// "2022-08-15" -> "August 15, 2022"
function inventoryDate(text) {
    const [year, month, day] = String(text).split("-").map(Number);
    if (!year || !month || !day) return text;
    return new Date(year, month - 1, day).toLocaleDateString("en-CA", { year: "numeric", month: "long", day: "numeric" });
}

// All pictures of an item (also accepts the older single "image" field)
function inventoryImages(item) {
    if (Array.isArray(item.images)) return item.images.filter(Boolean);
    return item.image ? [item.image] : [];
}

// ============================================================
// SECTIONS
// The inventory page shows one section per entry, in this order.
// An item goes in the section whose "type" matches the item's type.
// Items with any other type appear under "Other" at the end.
// ============================================================
const inventorySections = [
    { title: "Computers", type: "Computer", icon: "fa-desktop" },
    { title: "Computer Parts", type: "Part", icon: "fa-microchip" },
    { title: "Audio",     type: "Audio",    icon: "fa-headphones" },
    { title: "Keyboards", type: "Keyboard", icon: "fa-keyboard" },
    { title: "Laptops",   type: "Laptop",   icon: "fa-laptop" },
    { title: "Tools",     type: "Tool",     icon: "fa-screwdriver-wrench" },
    { title: "Mice",      type: "Mouse",    icon: "fa-computer-mouse" },
    { title: "Consoles",  type: "Console",  icon: "fa-gamepad" },
    { title: "Games",     type: "Game",     icon: "fa-compact-disc" },
    { title: "Library",   type: "Book",     icon: "fa-book" },
];

function inventorySection(item) {
    const type = (item.type || "").toLowerCase();
    return inventorySections.find(section => section.type.toLowerCase() === type);
}

// Icon shown when an item has no picture: its section's icon
function inventoryIcon(item) {
    const section = inventorySection(item);
    return section ? section.icon : "fa-box";
}

// Builds the picture for an item, falling back to an icon
function inventoryPicture(item, className) {
    const frame = document.createElement("div");
    frame.className = className;
    const showIcon = () => {
        frame.replaceChildren();
        const icon = document.createElement("i");
        icon.className = "fas " + inventoryIcon(item);
        frame.appendChild(icon);
    };
    const src = inventoryImages(item)[0];
    if (src) {
        frame.classList.add("has-image");
        const img = document.createElement("img");
        img.src = src;
        img.alt = item.name;
        img.loading = "lazy";
        img.onerror = () => { frame.classList.remove("has-image"); showIcon(); };
        frame.appendChild(img);
    } else {
        showIcon();
    }
    return frame;
}
