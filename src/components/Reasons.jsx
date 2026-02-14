import { useState, useEffect, useRef } from 'react';

const Reasons = () => {
  const [visibleCards, setVisibleCards] = useState([]);
  const cardsRef = useRef([]);

  const reasons = [
    {
      id: 1,
      emoji: '🌟',
      title: 'You Light Up My Life',
      text: 'Your smile and positive energy brighten even my darkest days. You have this magical way of making everything better.'
    },
    {
      id: 2,
      emoji: '💪',
      title: 'My Biggest Supporter',
      text: 'You believe in me even when I don\'t believe in myself. Your encouragement gives me strength to chase my dreams.'
    },
    {
      id: 3,
      emoji: '😂',
      title: 'Laughter Therapy',
      text: 'No one makes me laugh like you do! Our inside jokes and silly moments are my favorite memories.'
    },
    {
      id: 4,
      emoji: '🤗',
      title: 'Always There',
      text: 'Through every high and low, you\'ve been by my side. Your loyalty and presence mean the world to me.'
    },
    {
      id: 5,
      emoji: '💝',
      title: 'Pure Heart',
      text: 'Your kindness and compassion inspire me every day. You have the most beautiful soul I\'ve ever known.'
    },
    {
      id: 6,
      emoji: '🎯',
      title: 'Honest & Real',
      text: 'You tell me what I need to hear, not just what I want to hear. Your honesty helps me grow and be better.'
    },
    {
      id: 7,
      emoji: '🌈',
      title: 'Adventure Partner',
      text: 'Every moment with you is an adventure. You make ordinary days extraordinary and life so much more fun.'
    },
    {
      id: 8,
      emoji: '🏠',
      title: 'My Safe Space',
      text: 'With you, I can be completely myself without any pretense. You accept me for who I am, flaws and all.'
    },
    {
      id: 9,
      emoji: '✨',
      title: 'Simply Irreplaceable',
      text: 'There\'s no one else like you in this world. You\'re one of a kind, and I\'m so grateful to have you in my life.'
    }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = cardsRef.current.indexOf(entry.target);
            if (index !== -1 && !visibleCards.includes(index)) {
              setVisibleCards((prev) => [...prev, index]);
            }
          }
        });
      },
      { threshold: 0.1 }
    );

    cardsRef.current.forEach((card) => {
      if (card) observer.observe(card);
    });

    return () => {
      cardsRef.current.forEach((card) => {
        if (card) observer.unobserve(card);
      });
    };
  }, []);

  return (
    <section className="reasons-section">
      <h2 className="section-title">Why You're Amazing 💖</h2>
      <p className="section-subtitle">Just a few of the countless reasons I cherish our friendship</p>
      
      <div className="reasons-grid">
        {reasons.map((reason, index) => (
          <div
            key={reason.id}
            ref={(el) => (cardsRef.current[index] = el)}
            className={`reason-card ${visibleCards.includes(index) ? 'visible' : ''}`}
          >
            <div className="reason-emoji">{reason.emoji}</div>
            <h3 className="reason-title">{reason.title}</h3>
            <p className="reason-text">{reason.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Reasons;
