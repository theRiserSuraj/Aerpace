import React, { useState } from 'react';
import './StoriesSection2025.css';

const StoriesSection2025 = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const stories = [
    {
      id: 1,
      imageClass: 'image-story--11-2',
      headline: 'Sensational finish',
      intro: "An impressive performance at the world's toughest rally, rounding out the two-week race with a fifth-place result on stage 12 to secure eighteenth overall."
    },
    {
      id: 2,
      imageClass: 'image-story--11-1',
      headline: 'Massive accomplishment',
      intro: 'Despite early penalties aerpace Racer Sanjay Takale showed great determination, delivering strong performances at Dakar Classic 2025.'
    }
  ];

  const handlePrev = () => {
    setCurrentSlide(prev => (prev > 0 ? prev - 1 : prev));
  };

  const handleNext = () => {
    setCurrentSlide(prev => (prev < stories.length - 1 ? prev + 1 : prev));
  };

  return (
    <section className="section section-stories" data-component-list="Stories" id="section--1">
      <div className="container">
        <div className="row">
          <div className="col-lg-11 col-xl-9 col-xxl-9">
            <h3 className="typography-stories-headline">
              Emerged as a true legend (2025)
            </h3>
            <p className="typography-stories-intro">
              aerpace Racer Sanjay Takale becomes the first Indian to finish the 
              <a href="the_first_indian_at_dakar.html">Dakar Rally 2025</a> 
              - one of the hardest tests of endurance. Here's to his talent, tenacity, and toughness.
            </p>
          </div>
        </div>
      </div>

      <div className="gallery-container">
        <button 
          className="nav-button left-btn"
          onClick={handlePrev}
          disabled={currentSlide === 0}
        >
          ❮
        </button>

        <div className="story-items">
          <div className="container">
            <div 
              className="story-items-track"
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {stories.map((story, index) => (
                <div 
                  key={story.id}
                  className={`story-item ${index === currentSlide ? 'active' : ''}`}
                >
                  <figure className={`image-story ${story.imageClass}`} />
                  <div className="story-item-copy">
                    <h4 className="typography-story-headline">{story.headline}</h4>
                    <p className="typography-story-intro">{story.intro}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <button 
          className="nav-button right-btn"
          onClick={handleNext}
          disabled={currentSlide === stories.length - 1}
        >
          ❯
        </button>
      </div>
    </section>
  );
};

export default StoriesSection2025;
