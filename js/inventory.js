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
//               tax = tax amount; discount, tax rate and total are worked out
//   rates       exchange rates on the purchase date, CAD per 1 unit of each
//               currency, e.g. { USD: 1.2908, EUR: 1.3142 }
//               Look up a date at https://www.bankofcanada.ca/rates/exchange/daily-exchange-rates/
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
        specs: "Ryzen 9 5950x / RTX 3090 / 32GB",
        images: [],
        description: "My main workstation.",
        details: {
            "CPU": "AMD Ryzen 9 5950X",
            "GPU": "NVIDIA GeForce RTX 3090",
            "Memory": "32GB",
        },
        manuals: [
            // { title: "Motherboard Manual", file: "manuals/main-desktop/motherboard.pdf" },
        ],
    },
    {
        id: "thinkpad-t14s-gen3",
        name: "ThinkPad T14s Gen 3",
        type: "Laptop",
        specs: "Ryzen 7 PRO 6850U / Radeon 680M / 14\" WUXGA",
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
            "CPU": "AMD Ryzen 7 PRO 6850U (8 cores / 16 threads, up to 4.7GHz)",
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
