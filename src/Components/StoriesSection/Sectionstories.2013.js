import React, { useState } from 'react';
import './StoriesSection2013.css';

const StoriesSection2013 = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  
  const stories = [
    {
      id: 1,
      imageClass: 'image-story--4-1',
      headline: 'Made for champions',
      intro: 'Exceptional wins at the Australia, Desert Strom, Japan, Mahahindra, Malaysian, New Caledonia, New Zealand, and Thailand rallies.'
    },
    {
      id: 2,
      imageClass: 'image-story--4-2',
      headline: 'Drives like a gladiator',
      intro: 'Prelude to a series of successes unparalleled in the history of motorsports.'
    },
    {
      id: 3,
      imageClass: 'image-story--4-3',
      headline: 'More races to go',
      intro: 'The name Sanjay Takale is now well known in the world of motrosports.'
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
      id="section-6"
    >
      <div className="container">
        <div className="row">
          <div className="col-lg-11 col-xl-9 col-xxl-9">
            <h3 className="typography-stories-headline">
              The race continues. (2013)
            </h3>
            <p className="typography-stories-intro">
              Sanjay Takale reaped the rewards in nearly all classes at the Malaysian Championship, Asia Cup and more. He shaped the era of the rally dominance like no other.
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

export default StoriesSection2013;
