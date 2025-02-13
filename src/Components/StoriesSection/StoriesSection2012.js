import React, { useState } from 'react';
import './StoriesSection2012.css';

const StoriesSection2012 = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  
  const stories = [
    {
      id: 1,
      imageClass: 'image-story--3-1',
      headline: 'Predestination',
      intro: 'In the APRC 2012, he secured the sensational victory of his career.'
    },
    {
      id: 2,
      imageClass: 'image-story--3-2',
      headline: 'A new beginning',
      intro: 'His win was the first to leave its mark in the Indian history of motorsports.'
    },
    {
      id: 3,
      imageClass: 'image-story--3-3',
      headline: 'Decisive turn',
      intro: 'The same year he also won the rally of New Zealand, Australia, New Caledonia, France and Japan.'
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
      id="section-7"
    >
      <div className="container">
        <div className="row">
          <div className="col-lg-11 col-xl-9 col-xxl-9">
            <h3 className="typography-stories-headline">
              An exceptional triumph. (2012)
            </h3>
            <p className="typography-stories-intro">
              Sanjay Takale won the APRC. This victory marks the beginning of a winning streak of motorsport successes for aerpace that has lasted for over 35 years.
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

export default StoriesSection2012;
