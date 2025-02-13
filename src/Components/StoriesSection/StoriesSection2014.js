import React, { useState } from 'react';
import './StoriesSection2014.css';

const StoriesSection2014 = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  
  const stories = [
    {
      id: 1,
      imageClass: 'image-story--5-1',
      headline: 'Unwavering dedication',
      intro: 'He blasted off in rallies unbelievably, one of those that give you a frisson of excitement.'
    },
    {
      id: 2,
      imageClass: 'image-story--5-2',
      headline: 'Glued to the podium',
      intro: 'Sanjay Takale who racked up numerous wins, raced against many elite drivers.'
    },
    {
      id: 3,
      imageClass: 'image-story--5-3',
      headline: 'In succession',
      intro: 'He had firmly established himself in the upper echelons of the rally motorsports.'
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
      id="section-5"
    >
      <div className="container">
        <div className="row">
          <div className="col-lg-11 col-xl-9 col-xxl-9">
            <h3 className="typography-stories-headline">
              Pioneer new dimensions. (2014)
            </h3>
            <p className="typography-stories-intro">
              Success under tough competition is proof of the passion of racing – and provides a whole new perspective from the racetrack to the podium and back again.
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

export default StoriesSection2014;
