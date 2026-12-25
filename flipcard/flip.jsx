
import React from "react";
import "./FlipkartHeader.css";

function FlipkartHeader() {

  const categories = [
    { icon: "🛍️", name: "For You" },
    { icon: "👕", name: "Fashion" },
    { icon: "📱", name: "Mobiles" },
    { icon: "💻", name: "Electronics" },
    { icon: "🧴", name: "Beauty" },
    { icon: "💡", name: "Home" },
    { icon: "📺", name: "Appliances" },
    { icon: "🧸", name: "Toys, Baby" },
    { icon: "🍔", name: "Food & Health" },
    { icon: "🚗", name: "Auto Accessories" },
    { icon: "🏏", name: "Sports" },
    { icon: "🛋️", name: "Furniture" },
    { icon: "📚", name: "Books" },
    { icon: "🛵", name: "2 Wheelers" }
  ];

  return (
    <div className="header">

      {/* Top Section */}
      <div className="top-section">

        <div className="logo-section">
          <button className="flipkart">
            🔵 Flipkart
          </button>

          <button className="travel">
            ✈️ Travel
          </button>
        </div>

        <div className="location">
          📍 GLA UNIVERSITY MATHURA, gla universi... ❯
          <span>🪙 0</span>
        </div>

      </div>

      {/* Search Section */}
      <div className="search-section">

        <div className="search-box">
          <span>⌕</span>
          <input
            type="text"
            placeholder="Search for Products, Brands and More"
          />
        </div>

        <div className="user-options">
          <span>☻ Kartik ﹀</span>
          <span>More ﹀</span>
          <span>🛒 Cart <sup>17</sup></span>
        </div>

      </div>

      {/* Category Section */}
      <div className="category-section">

        {categories.map((item, index) => (
          <div
            className={`category ${index === 0 ? "active" : ""}`}
            key={index}
          >
            <div className="category-icon">
              {item.icon}
            </div>

            <p>{item.name}</p>
          </div>
        ))}

      </div>

    </div>
  );
}

export default FlipkartHeader;
