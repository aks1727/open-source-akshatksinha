"use client";

import { useState } from "react";
import { SearchIcon } from "@/components/icons";

type PickerTab = "search" | "recent" | "favorites";

type SampleEntry = {
  glyph: string;
  name: string;
  category: string;
  favorite?: boolean;
};

const entriesByTab: Record<PickerTab, { query: string; items: SampleEntry[] }> = {
  search: {
    query: "linux · productivity",
    items: [
      { glyph: "🐧", name: "penguin", category: "Animals & Nature", favorite: true },
      { glyph: "⚡", name: "voltage", category: "Symbols" },
      { glyph: "🔎", name: "search", category: "Objects" },
      { glyph: "📋", name: "clipboard", category: "Objects" },
      { glyph: "⌨️", name: "keyboard", category: "Objects" },
      { glyph: "✨", name: "sparkles", category: "Activities", favorite: true },
    ],
  },
  recent: {
    query: "recent · sqlite history",
    items: [
      { glyph: "🚀", name: "rocket", category: "Travel & Places", favorite: true },
      { glyph: "✅", name: "verified", category: "Symbols" },
      { glyph: "🐧", name: "penguin", category: "Animals & Nature", favorite: true },
      { glyph: "🛠️", name: "tooling", category: "Objects" },
      { glyph: "📦", name: "package", category: "Objects" },
      { glyph: "💬", name: "message", category: "Smileys" },
    ],
  },
  favorites: {
    query: "favorites · akmoji.db",
    items: [
      { glyph: "🐧", name: "penguin", category: "Animals & Nature", favorite: true },
      { glyph: "🚀", name: "rocket", category: "Travel & Places", favorite: true },
      { glyph: "✨", name: "sparkles", category: "Activities", favorite: true },
      { glyph: "🔖", name: "bookmark", category: "Objects", favorite: true },
      { glyph: "🧩", name: "module", category: "Activities", favorite: true },
      { glyph: "⚙️", name: "settings", category: "Objects", favorite: true },
    ],
  },
};

export default function AkmojiVisual() {
  const [tab, setTab] = useState<PickerTab>("search");
  const [selectedIndex, setSelectedIndex] = useState(0);

  const current = entriesByTab[tab];
  const activeItem = current.items[selectedIndex] ?? current.items[0];

  function handleTabChange(nextTab: PickerTab) {
    setTab(nextTab);
    setSelectedIndex(0);
  }

  return (
    <div className="project-terminal akmoji-schematic" aria-label="Illustrative interface schematic for Akmoji floating emoji picker">
      <div className="terminal-bar">
        <span><i /><i /><i /></span>
        <b>akmoji.desktop</b>
        <em>GTK4 / Libadwaita</em>
      </div>

      <div className="akmoji-body">
        <div className="akmoji-search-row">
          <SearchIcon />
          <span className="akmoji-query">{current.query}</span>
          <span className="akmoji-badge">IBus</span>
        </div>

        <div className="akmoji-tabs" role="tablist" aria-label="Akmoji preview views">
          <button
            type="button"
            role="tab"
            aria-selected={tab === "search"}
            className={tab === "search" ? "is-active" : undefined}
            onClick={() => handleTabChange("search")}
          >
            Search
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === "recent"}
            className={tab === "recent" ? "is-active" : undefined}
            onClick={() => handleTabChange("recent")}
          >
            Recent
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === "favorites"}
            className={tab === "favorites" ? "is-active" : undefined}
            onClick={() => handleTabChange("favorites")}
          >
            Favorites
          </button>
        </div>

        <div className="akmoji-grid" role="listbox" aria-label="Sample emoji slots">
          {current.items.map((item, index) => (
            <button
              key={`${tab}-${item.name}`}
              type="button"
              role="option"
              aria-selected={selectedIndex === index}
              className={`akmoji-cell ${selectedIndex === index ? "is-selected" : ""}`}
              onClick={() => setSelectedIndex(index)}
            >
              <span className="akmoji-glyph" aria-hidden="true">{item.glyph}</span>
              <span className="akmoji-cell-label">{item.name}</span>
              {item.favorite && <i className="akmoji-fav" aria-label="Favorite" />}
            </button>
          ))}
        </div>

        <div className="akmoji-status">
          <span>
            {activeItem.glyph} <b>{activeItem.name}</b> · {activeItem.category}
          </span>
          <em>akmoji.db</em>
        </div>
      </div>

      <div className="terminal-footer">
        <span>X11 / WAYLAND · CLIPBOARD FALLBACK</span>
        <span>UI SCHEMATIC</span>
      </div>
    </div>
  );
}
