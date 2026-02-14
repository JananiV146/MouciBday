import { useState } from 'react';
import confetti from 'canvas-confetti';
import birthdaySong from '../assets/birthday-song.mp3';

const Surprise = () => {
  const [isRevealed, setIsRevealed] = useState(false);
  const [audioError, setAudioError] = useState(false);

  const triggerConfetti = () => {
    // Multiple confetti bursts for extra celebration
    const duration = 3000;
    const end = Date.now() + duration;

    const colors = ['#FFE5EC', '#FFC2D1', '#E5D4FF', '#D4A5FF', '#FF69B4'];

    (function frame() {
      confetti({
        particleCount: 5,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: colors
      });
      confetti({
        particleCount: 5,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: colors
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    }());

    // Big burst in the center
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: colors
    });
  };

  const handleSurprise = () => {
    setIsRevealed(true);
    triggerConfetti();

    // Play birthday song
    try {
      const audio = new Audio(birthdaySong);
      audio.volume = 0.5;
      audio.loop = true;
      audio.play().catch((error) => {
        console.log('Audio playback failed:', error);
        setAudioError(true);
      });
    } catch (error) {
      console.log('Audio loading failed:', error);
      setAudioError(true);
    }
  };

  return (
    <section className="surprise-section">
      {!isRevealed ? (
        <div className="surprise-button-container">
          <button className="surprise-button" onClick={handleSurprise}>
            Click for a Surprise 💝
          </button>
          <p className="surprise-hint">Go ahead, you know you want to! 😊</p>
        </div>
      ) : (
        <div className="surprise-message">
          <h2 className="surprise-title">🎉 Happy Birthday! 🎉</h2>
          <div className="surprise-content">
            <p className="surprise-text">
              Today is YOUR day, and I want you to know how incredibly special you are to me. 
              You've been there through every laugh, every tear, every crazy adventure, and every quiet moment. 
              You're not just my best friend – you're my chosen family, my confidant, my partner in crime, 
              and the person who makes life infinitely better just by being in it.
            </p>
            <p className="surprise-text">
              I hope this year brings you all the happiness, success, and amazing experiences you deserve. 
              May your dreams come true, your heart stay full of joy, and your days be filled with laughter. 
              Thank you for being YOU – authentic, beautiful, kind, and absolutely irreplaceable.
            </p>
            <p className="surprise-text">
              Here's to another year of unforgettable memories together! 🥳✨
            </p>
            <div className="surprise-hearts">
              💙 💙 💙 💙 💙
            </div>
            {audioError && (
              <p className="audio-note">
                (Click to enable audio if it didn't play automatically! 🎵)
              </p>
            )}
          </div>
        </div>
      )}
    </section>
  );
};

export default Surprise;
