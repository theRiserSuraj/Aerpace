import React, { useState } from 'react';
import './StoriesSection1987.css';

const StoriesSection1987 = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  
  const stories = [
    {
      id: 1,
      imageClass: 'image-story--1-1',
      headline: 'Record on wheels',
      intro: 'Sanjay Takale won more than 75 Trophies in major motorbike race.'
    },
    {
      id: 2,
      imageClass: 'image-story--1-2',
      headline: 'Motorbike dominance',
      intro: 'No motorbike racer dominated his era quite like Sanjay Takale.'
    },
    {
      id: 3,
      imageClass: 'image-story--1-3',
      headline: 'Racing successes',
      intro: 'In addition to his racing titles, he also set several speed records.'
    }
  ];

  const handleNext = () => {
    setActiveIndex(prev => Math.min(prev + 1, stories.length - 1));
  };

  const handlePrev = () => {
    setActiveIndex(prev => Math.max(prev - 1, 0));
  };

  return (
    <section 
      className="section section-stories bs-docs-section" 
      data-component-list="Stories" 
      id="section-9"
    >
      <div className="container">
        <div className="row">
          <div className="col-lg-11 col-xl-9 col-xxl-9">
            <h3 className="typography-stories-headline">
              Warm-up: The first laps. (1987-2001)
            </h3>
            <p className="typography-stories-intro">
              Sanjay Takale laid the foundations for a long-term involvement in motor racing in 1987 with presence at important motorbike racing events.
            </p>
          </div>
        </div>
      </div>

      <div className="gallery-container">
        <button 
          className="nav-button left-btn"
          onClick={handlePrev}
          disabled={activeIndex === 0}
        >
          ❮
        </button>

        <div className="story-items">
          <div className="container">
            <div 
              className="story-items-track"
              style={{ transform: `translateX(-${activeIndex * 100}%)` }}
            >
              {stories.map((story, index) => (
                <div 
                  key={story.id}
                  className={`story-item ${index === activeIndex ? 'active' : ''}`}
                >
                  <figure className={`image-story ${story.imageClass}`} />
                  <div className="story-item-copy">
                    <h4 className="typography-story-headline">
                      {story.headline}
                    </h4>
                    <p className="typography-story-intro">
                      {story.intro}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <button 
          className="nav-button right-btn"
          onClick={handleNext}
          disabled={activeIndex === stories.length - 1}
        >
          ❯
        </button>
      </div>
    </section>
  );
};

export default StoriesSection1987;
