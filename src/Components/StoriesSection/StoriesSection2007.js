import React, { useState } from 'react';
import './StoriesSection2007.css';

const StoriesSection2007 = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  
  const stories = [
    {
      id: 1,
      imageClass: 'image-story--2-1',
      headline: 'The rally superstar',
      intro: 'He went from humble beginnings toa the top of rally championships.'
    },
    {
      id: 2,
      imageClass: 'image-story--2-2',
      headline: 'International success',
      intro: 'Triumph in the most extreme of all motorsport competitions.'
    },
    {
      id: 3,
      imageClass: 'image-story--2-3',
      headline: 'Cruising to victory',
      intro: 'Desert Storm Rally, Himalayan Rally, Nagaland Rally, Dakshin Dare, Spice Challenge Kerala, Royal Rajasthan Rally.'
    }
  ];

  const handleNext = () => {
    setActiveIndex(prev => Math.min(prev + 1, stories.length - 1));
  };

  const handlePrev = () => {
    setActiveIndex(prev => Math.max(prev - 1, 0));
  };

  return (
    <section className="section section-stories bs-docs-section" data-component-list="Stories" id="section-8">
      <div className="container">
        <div className="row">
          <div className="col-lg-11 col-xl-9 col-xxl-9">
            <h3 className="typography-stories-headline">
              The next milestone. (2007-2011)
            </h3>
            <p className="typography-stories-intro">
              After winning numerous motorbike race trophies, he switched to rally and his incredible pace has seen him scale the career ladder at lightning speed.
            </p>
          </div>
        </div>
      </div>

      <div className="gallery-container">
        <button 
          className="nav-button left-btn"
          onClick={handlePrev}
          disabled={activeIndex === 0}
          aria-label="Previous story"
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
          disabled={activeIndex === stories.length - 1}
          aria-label="Next story"
        >
          ❯
        </button>
      </div>
    </section>
  );
};

export default StoriesSection2007;
