import React, { useState } from 'react';
import './StoriesSection2019.css';

const StoriesSection2019 = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  
  const stories = [
    {
      id: 1,
      imageClass: 'image-story--9-1',
      headline: 'Incomparable eight',
      intro: 'aerpace racers finished 8th at the FIA Motorsport Games, 2022 in France. At the wheel of Peugeot 208, Mr Takale raced in the Rally4.'
    },
    {
      id: 2,
      imageClass: 'image-story--9-2',
      headline: 'Continuing success',
      intro: 'He was awarded a special appreciation trophy for his bravery and driving style at the Circuit Paul Ricard during the podium ceremony.'
    },
    {
      id: 3,
      imageClass: 'image-story--9-3',
      headline: 'We set the pace',
      intro: 'His commitment to success, combined with a competitive spirit, fortitude and team spirit are values that are also writ large at aerpace.'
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
      id="section-1"
    >
      <div className="container">
        <div className="row">
          <div className="col-lg-11 col-xl-9 col-xxl-9">
            <h3 className="typography-stories-headline">
              Full speed ahead (2019-2022)
            </h3>
            <p className="typography-stories-intro">
              In 2022 he embarks on a new chapter, joining the aerpace racers. Together we believe everyday mobility must demonstrate the same acceleration as the racing cars themselves.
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

export default StoriesSection2019;
