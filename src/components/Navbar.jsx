import React from "react";

export default function Navbar() {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <h1 className="font-bold text-lg">Kitty Trainer</h1>
        <div className="hidden md:flex gap-8 text-sm font-medium">
          <button onClick={() => scrollTo("hero")}>Home</button>
          <button onClick={() => scrollTo("welcome")}>About</button>
          <button onClick={() => scrollTo("topics")}>Topics</button>
        </div>
      </div>
    </nav>
  );
}
