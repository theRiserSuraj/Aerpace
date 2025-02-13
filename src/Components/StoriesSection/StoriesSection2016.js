import React, { useState } from 'react';
import './StoriesSection2016.css';

const StoriesSection2016 = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  
  const stories = [
    {
      id: 1,
      imageClass: 'image-story--6-1',
      headline: 'Arunachal Pradesh Rally',
      intro: '2016'
    },
    {
      id: 2,
      imageClass: 'image-story--6-2',
      headline: 'Asia Cross Country Rally',
      intro: 'Thailand 2016'
    },
    {
      id: 3,
      imageClass: 'image-story--6-3',
      headline: 'Australia Rally',
      intro: '2016'
    },
    {
      id: 4,
      imageClass: 'image-story--6-4',
      headline: 'Chikmanglur Rally',
      intro: '2016'
    },
    {
      id: 5,
      imageClass: 'image-story--6-5',
      headline: 'Estonia Rally',
      intro: '2016'
    },
    {
      id: 6,
      imageClass: 'image-story--6-6',
      headline: 'Japan Rally',
      intro: 'Tsumagoi 2016'
    },
    {
      id: 7,
      imageClass: 'image-story--6-7',
      headline: 'Japan Rally',
      intro: '2016'
    },
    {
      id: 8,
      imageClass: 'image-story--6-8',
      headline: 'Malaysia Rally',
      intro: '2016'
    },
    {
      id: 9,
      imageClass: 'image-story--6-9',
      headline: 'Whangarei Rally',
      intro: 'New Zealand 2016'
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
      id="section-4"
    >
      <div className="container">
        <div className="row">
          <div className="col-lg-11 col-xl-9 col-xxl-9">
            <h3 className="typography-stories-headline">
              No one-hit wonder. (2016)
            </h3>
            <p className="typography-stories-intro">
              With proven success even in the most extreme of all motorsport competitions, Sanjay Takale began with a winning streak that was to last for many years.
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

export default StoriesSection2016;
