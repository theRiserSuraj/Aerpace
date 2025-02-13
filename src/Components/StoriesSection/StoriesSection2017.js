import React, { useState } from 'react';
import './StoriesSection2017.css';

const StoriesSection2017 = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  
  const stories = [
    {
      id: 1,
      imageClass: 'image-story--7-1',
      headline: 'Japan Rally',
      intro: '2017'
    },
    {
      id: 2,
      imageClass: 'image-story--7-2',
      headline: 'Khemer Raid Rally',
      intro: 'Thailand 2017'
    },
    {
      id: 3,
      imageClass: 'image-story--7-3',
      headline: 'Khemer Raid Rally',
      intro: 'Combodia 2017'
    },
    {
      id: 4,
      imageClass: 'image-story--7-4',
      headline: 'Malaysia Rally',
      intro: 'Perlis 2017'
    },
    {
      id: 5,
      imageClass: 'image-story--7-5',
      headline: 'Thailand Rally',
      intro: '2017'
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
      id="section-3"
    >
      <div className="container">
        <div className="row">
          <div className="col-lg-11 col-xl-9 col-xxl-9">
            <h3 className="typography-stories-headline">
              Garnering attention. (2017)
            </h3>
            <p className="typography-stories-intro">
              He had proven himself, and showed the world, garnering a good deal of attention and respect in the process. He already knew that the next chapter in his career was waiting for him.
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

export default StoriesSection2017;
