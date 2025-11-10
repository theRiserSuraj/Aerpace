import React, { useState, useEffect, useRef } from 'react';
import StoriesSection2025 from '../StoriesSection/StoriesSection2025';
import StoriesSection2023 from '../StoriesSection/StoriesSection2023';
import StoriesSection2019 from '../StoriesSection/StoriesSection2019';
import StoriesSection2018 from '../StoriesSection/StoriesSection2018';
import StoriesSection2017 from '../StoriesSection/StoriesSection2017';
import StoriesSection2016 from '../StoriesSection/StoriesSection2016';
import StoriesSection2014 from '../StoriesSection/StoriesSection2014';
import StoriesSection2013 from '../StoriesSection/Sectionstories.2013';
import StoriesSection2012 from '../StoriesSection/StoriesSection2012';
import StoriesSection2007 from '../StoriesSection/StoriesSection2007';
import StoriesSection1987 from '../StoriesSection/StoriesSection1987';
import './TimelineContent.css';

const TimelineContent = () => {
  const [activeSection, setActiveSection] = useState('section--1');
  const [slidingSection, setSlidingSection] = useState(null);
  const [isScrolling, setIsScrolling] = useState(false);
  const contentRef = useRef(null);
  const scrollTimeout = useRef(null);

  const sections = [
    { id: 'section--1', label: '2025', component: StoriesSection2025 },
    { id: 'section-0', label: '2023-2024', component: StoriesSection2023 },
    { id: 'section-1', label: '2019-2022', component: StoriesSection2019 },
    { id: 'section-2', label: '2018', component: StoriesSection2018 },
    { id: 'section-3', label: '2017', component: StoriesSection2017 },
    { id: 'section-4', label: '2016', component: StoriesSection2016 },
    { id: 'section-5', label: '2014', component: StoriesSection2014 },
    { id: 'section-6', label: '2013', component: StoriesSection2013 },
    { id: 'section-7', label: '2012', component: StoriesSection2012 },
    { id: 'section-8', label: '2007-2011', component: StoriesSection2007 },
    { id: 'section-9', label: '1987-2001', component: StoriesSection1987 }
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolling(true);
      
      if (scrollTimeout.current) {
        clearTimeout(scrollTimeout.current);
      }

      scrollTimeout.current = setTimeout(() => {
        setIsScrolling(false);
      }, 150);

      const scrollPosition = contentRef.current.scrollTop;
      const viewportHeight = contentRef.current.clientHeight;

      sections.forEach(({ id }) => {
        const element = document.getElementById(id);
        if (element) {
          const rect = element.getBoundingClientRect();
          const parentRect = contentRef.current.getBoundingClientRect();
          const relativeTop = rect.top - parentRect.top;

          if (relativeTop >= 0 && relativeTop <= viewportHeight / 2) {
            setActiveSection(id);
            if (!isScrolling) {
              setSlidingSection(null);
            }
          }
        }
      });
    };

    const contentElement = contentRef.current;
    contentElement.addEventListener('scroll', handleScroll);
    return () => {
      contentElement.removeEventListener('scroll', handleScroll);
      if (scrollTimeout.current) {
        clearTimeout(scrollTimeout.current);
      }
    };
  }, [isScrolling]);

  const scrollToSection = (sectionId) => {
    setSlidingSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      contentRef.current.scrollTo({
        top: element.offsetTop,
        behavior: 'smooth'
      });
    }
  };

  const handleBackToTop = () => {
    setSlidingSection('section--1');
    setActiveSection('section--1');
    contentRef.current.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
    setTimeout(() => {
      setSlidingSection(null);
    }, 1000);
  };

  return (
    <div className="timeline-wrapper">
      <nav className="sticky-family-nav-wrapper">
        <ul className="sticky-family-nav-items">
          {sections.map(({ id, label }) => (
            <li 
              key={id}
              className={`sticky-family-nav-item 
                ${activeSection === id ? 'active' : ''} 
                ${slidingSection === id ? 'sliding' : ''}`}
            >
              <button 
                className="family-nav-link"
                onClick={() => scrollToSection(id)}
              >
                <div className="timeline-indicator"></div>
                <span className="year-label">{label}</span>
              </button>
            </li>
          ))}
          <button 
            className="back-to-top"
            onClick={handleBackToTop}
          >
            Back to top
          </button>
        </ul>
      </nav>

      <main className="timeline-content" ref={contentRef}>
        {sections.map(({ id, component: Component }) => (
          <section key={id} id={id} className="section-container">
            <Component />
          </section>
        ))}
      </main>
    </div>
  );
};

export default TimelineContent;