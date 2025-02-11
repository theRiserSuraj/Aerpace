import React from 'react';
import './HeroSection.css';

const HeroSection = () => {
  return (
    <section className="section section-hero">
      <div className="hero-copy-position">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-xl-9 col-md-10">
              <div className="hero-copy">
                <h4 className="typography-eyebrow d-none"></h4>
                <h1 className="typography-hero-headline">
                  We live and breathe<br /> motorsport
                </h1>
                <p className="typography-intro-super">
                  aerpace racers team heralds the beginning of a new philosophy to accelerate the rally sport.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="hero-image"></div>
    </section>
  );
};

export default HeroSection;
