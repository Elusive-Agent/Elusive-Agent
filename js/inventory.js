// ============================================================
// INVENTORY DATA
// Add one object per item. Only id, name and type are required.
//
//   id          unique, lowercase, no spaces (used in the page link)
//   name        display name
//   type        which section it goes in: "Computer", "Laptop", "Audio",
//               "Part", "Keyboard", "Mouse", "Console", "Game" or "Tool"
//   specs       one-line summary shown on the inventory list
//   image       path to a picture, e.g. "images/inventory/main-desktop.webp"
//               (leave out to show an icon instead)
//   description text for the item page; a blank line starts a new paragraph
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
        image: "",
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
];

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
    if (item.image) {
        const img = document.createElement("img");
        img.src = item.image;
        img.alt = item.name;
        img.loading = "lazy";
        img.onerror = showIcon;
        frame.appendChild(img);
    } else {
        showIcon();
    }
    return frame;
}
