import { useState, useEffect } from 'react';

const Hero = () => {
  const [typedText, setTypedText] = useState('');
  const fullText = "You are the most beautiful chapter of my life and my forever safe place.";
  
  useEffect(() => {
    let index = 0;
    const timer = setInterval(() => {
      if (index <= fullText.length) {
        setTypedText(fullText.slice(0, index));
        index++;
      } else {
        clearInterval(timer);
      }
    }, 50);
    
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="hero">
      {/* Floating hearts background */}
      <div className="hearts-container">
        {[...Array(15)].map((_, i) => (
          <div 
            key={i} 
            className="floating-heart"
            style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${5 + Math.random() * 5}s`
            }}
          >
            💖
          </div>
        ))}
      </div>

      <div className="hero-content">
        <h1 className="hero-title glow-text">
          Happy Birthday Mouciii💖
        </h1>
        <p className="hero-subtitle typing-text">
          {typedText}
          <span className="cursor">|</span>
        </p>
      </div>
    </section>
  );
};

export default Hero;
