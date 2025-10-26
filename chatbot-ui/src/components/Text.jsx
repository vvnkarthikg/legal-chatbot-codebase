import React, { useState, useEffect } from "react";

const quotes = [
  "Let’s respect our Constitution, our National Flag, and the National Anthem — they represent who we are as a nation.",
  "✨ Remember the values that inspired our freedom fighters? Let's live by those ideals every day.",
  "🛡️ It’s our duty to stand by India’s unity and integrity — always and everywhere.",
  "🫡 When😊 the country needs us, we should be ready to serve — that’s real patriotism.",
  "🤝 Let's treat everyone equally and promote harmony — regardless of religion, language, or region. And always stand up for the dignity of women. 👩‍🦰",
  "🎭 India’s culture is rich and diverse — let’s appreciate it and keep it alive.",
  "🌿 Love nature? It’s our job to protect forests, rivers, wildlife — and be kind to all living beings. 🐘🐦",
  "🧠 Be curious! Let’s think scientifically, stay human at heart, and always be open to change and new ideas. 🔬",
  "🏛️ Public property belongs to all of us — let’s protect it and say no to violence. 🚫🧱",
  "🚀 In whatever we do, let’s aim for excellence — that’s how we grow as individuals and as a nation. 💪",
  "📖If you have a child between 6 and 14 years old, make sure they get a good education — it’s a duty, not just a choice! 🧒🎒"
];





export default function RotatingQuotes() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const intervalId = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % quotes.length);
    }, 4000); // change every 3 seconds

    return () => clearInterval(intervalId); // cleanup on unmount
  }, []);

  return (
    <div className="text-center italic text-lg font-semibold p-4">
      <p>{quotes[currentIndex]}</p>
    </div>
  );
}
