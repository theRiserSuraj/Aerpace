import React, { useState } from 'react';
import './StoriesSection2023.css';

const StoriesSection2023 = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  
  const stories = [
    {
      id: 1,
      imageClass: 'image-story--10-1',
      headline: 'Surged to the top',
      intro: 'aerpace Racer took the top spot in the 4-wheel category, despite being troubled by the challenging course that was difficult to navigate.'
    },
    {
      id: 2,
      imageClass: 'image-story--10-2',
      headline: 'Perseverance pays off',
      intro: 'Sanjay Takale showed consistent speed, impressive stamina and tenacity to conquer the minute-by-minute competition at the AXCR 2024.'
    }
  ];

  const handlePrev = () => {
    setCurrentSlide(prev => (prev > 0 ? prev - 1 : prev));
  };

  const handleNext = () => {
    setCurrentSlide(prev => (prev < stories.length - 1 ? prev + 1 : prev));
  };

  return (
    <section className="section section-stories" data-component-list="Stories" id="section-0">
      <div className="container">
        <div className="row">
          <div className="col-lg-11 col-xl-9 col-xxl-9">
            <h3 className="typography-stories-headline">
              Unquestionably the best (2023-2024)
            </h3>
            <p className="typography-stories-intro">
              His humble demeanor might not state it, but the trophy cabinet at this home speaks volumes about his accomplishments. And to add to that glittering cabinet he now has 2 more.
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

export default StoriesSection2023;
