import React, { useState } from 'react';
import './StoriesSection2018.css';

const StoriesSection2018 = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  
  const stories = [
    {
      id: 1,
      imageClass: 'image-story--8-6',
      headline: 'WRC Finland Rally',
      intro: '2018'
    },
    {
      id: 2,
      imageClass: 'image-story--8-1',
      headline: 'Iceland Adenture Tour',
      intro: '2018'
    },
    {
      id: 3,
      imageClass: 'image-story--8-2',
      headline: 'Latvia Rally',
      intro: 'Tallin 2018'
    },
    {
      id: 4,
      imageClass: 'image-story--8-3',
      headline: 'Latvia Rally',
      intro: 'Talsi 2018'
    },
    {
      id: 5,
      imageClass: 'image-story--8-4',
      headline: 'Thailand 4x4 Rally',
      intro: 'Feb 2018'
    },
    {
      id: 6,
      imageClass: 'image-story--8-5',
      headline: 'Thailand 4x4 Rally',
      intro: 'Dec 2018'
    }
  ];

  const handleNext = () => {
    setActiveIndex(prev => Math.min(prev + 1, stories.length - 1));
  };

  const handlePrev = () => {
    setActiveIndex(prev => Math.max(prev - 1, 0));
  };

  return (
    <section className="section section-stories bs-docs-section" data-component-list="Stories" id="section-2">
      <div className="container">
        <div className="row">
          <div className="col-lg-11 col-xl-9 col-xxl-9">
            <h3 className="typography-stories-headline">
              In the fast track. (2018)
            </h3>
            <p className="typography-stories-intro">
              From 2018 on, Sanjay Takale continued his racing successes at WRC level – continued to dominate motor racing in the years that followed.
            </p>
          </div>
        </div>
      </div>

      <div className="gallery-container">
        <button 
          className="nav-button left-btn"
          onClick={handlePrev}
          disabled={activeIndex === 0}
          aria-label="Previous slide"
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
          aria-label="Next slide"
        >
          ❯
        </button>
      </div>
    </section>
  );
};

export default StoriesSection2018;
