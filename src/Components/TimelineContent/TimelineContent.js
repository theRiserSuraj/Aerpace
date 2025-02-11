import React, { useState, useEffect } from 'react';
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

  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll('.section-stories');
      sections.forEach(section => {
        const rect = section.getBoundingClientRect();
        if (rect.top >= 0 && rect.top <= window.innerHeight / 2) {
          setActiveSection(section.id);
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="timeline-wrapper">
      <nav className="sticky-family-nav-wrapper bs-docs-sidebar" role="complementary">
        <ul className="sticky-family-nav-items nav bs-docs-sidenav">
          <li className={`sticky-family-nav-item ${activeSection === 'section--1' ? 'active' : ''}`}>
            <a className="family-nav-link" href="#section--1">2025</a>
          </li>
          <li className={`sticky-family-nav-item ${activeSection === 'section-0' ? 'active' : ''}`}>
            <a className="family-nav-link" href="#section-0">2023-2024</a>
          </li>
          <li className={`sticky-family-nav-item ${activeSection === 'section-1' ? 'active' : ''}`}>
            <a className="family-nav-link" href="#section-1">2019-2022</a>
          </li>
          <li className={`sticky-family-nav-item ${activeSection === 'section-2' ? 'active' : ''}`}>
            <a className="family-nav-link" href="#section-2">2018</a>
          </li>
          <li className={`sticky-family-nav-item ${activeSection === 'section-3' ? 'active' : ''}`}>
            <a className="family-nav-link" href="#section-3">2017</a>
          </li>
          <li className={`sticky-family-nav-item ${activeSection === 'section-4' ? 'active' : ''}`}>
            <a className="family-nav-link" href="#section-4">2016</a>
          </li>
          <li className={`sticky-family-nav-item ${activeSection === 'section-5' ? 'active' : ''}`}>
            <a className="family-nav-link" href="#section-5">2014</a>
          </li>
          <li className={`sticky-family-nav-item ${activeSection === 'section-6' ? 'active' : ''}`}>
            <a className="family-nav-link" href="#section-6">2013</a>
          </li>
          <li className={`sticky-family-nav-item ${activeSection === 'section-7' ? 'active' : ''}`}>
            <a className="family-nav-link" href="#section-7">2012</a>
          </li>
          <li className={`sticky-family-nav-item ${activeSection === 'section-8' ? 'active' : ''}`}>
            <a className="family-nav-link" href="#section-8">2007-2011</a>
          </li>
          <li className={`sticky-family-nav-item ${activeSection === 'section-9' ? 'active' : ''}`}>
            <a className="family-nav-link" href="#section-9">1987-2001</a>
          </li>
          <a href="#top" className="back-to-top">Back to top</a>
        </ul>
      </nav>

      <main className="timeline-content">
        <StoriesSection2025 />
        <StoriesSection2023 />
        <StoriesSection2019 />
        <StoriesSection2018 />
        <StoriesSection2017 />
        <StoriesSection2016 />
        <StoriesSection2014 />
        <StoriesSection2013 />
        <StoriesSection2012 />
        <StoriesSection2007 />
        <StoriesSection1987 />
      </main>
    </div>
  );
};

export default TimelineContent;
