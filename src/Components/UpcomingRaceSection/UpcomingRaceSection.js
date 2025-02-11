import React, { useState, useEffect } from 'react';
import './UpcomingRaceSection.css';

// Calendar icon as an inline SVG component
const CalendarIcon = () => (
  <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path 
      fillRule="evenodd" 
      clipRule="evenodd" 
      d="M18.5 3h-4V2a.5.5 0 0 0-.5-.5h-.5a.5.5 0 0 0-.5.5v1H9V2a.5.5 0 0 0-.5-.5H8a.5.5 0 0 0-.5.5v1h-4a.5.5 0 0 0-.5.5v15a.5.5 0 0 0 .5.5h15a.5.5 0 0 0 .5-.5v-15a.5.5 0 0 0-.5-.5m-1 14.5h-13v-13h3v1A.5.5 0 0 0 8 6h.5a.5.5 0 0 0 .5-.5v-1h4v1a.5.5 0 0 0 .5.5h.5a.5.5 0 0 0 .5-.5v-1h3z" 
      fill="currentColor"
    />
  </svg>
);

// Saudi Arabia flag as an inline SVG component
const SaudiFlag = () => (
  <svg width="30" height="20" viewBox="0 0 30 20">
    <rect width="30" height="20" fill="#006C35"/>
    <g fill="#FFFFFF">
      <path d="M8 5h14v4H8z"/>
      <path d="M10 10h2l-1 3zM18 10h2l-1 3z"/>
    </g>
  </svg>
);

const UpcomingRaceSection = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    const targetDate = new Date('2025-01-03').getTime();

    const timer = setInterval(() => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((difference % (1000 * 60)) / 1000)
        });
      }
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const CountdownCircle = ({ value, label }) => (
    <div className="time">
      <canvas className="bg"></canvas>
      <canvas className="circle"></canvas>
      <div className="count">{value}</div>
      <div className="text">{label}</div>
    </div>
  );

  return (
    <section className="section section-family upcomingRace">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-xl-9 col-md-10">
            <h2 className="typography-stories-headline section-title">
              Dakar Rally 2025
            </h2>
            <p className="typography-stories-intro">
              aerpace Racer Sanjay Takale will be the first Indian to compete in the Dakar Classic; 
              a gruelling route stretching for almost 8,000 kilometres — from Bisha to Shubaytah.
            </p>
            <p className="typography-stories-intro">
              <span className="upcomingRace_countdown_icon">
                <CalendarIcon />
              </span>
              3 - 17 January 2025, 
              <span className="upcomingRace_countdown_flag">
                <SaudiFlag />
              </span>
              Saudi Arabia
            </p>
           <p>The ultimate endurance race has begun!</p>
            <div className="upcomingRace_countdown badges">
              <div className="countup circletimer">
                <CountdownCircle value={timeLeft.days} label="DAYS" />
                <CountdownCircle value={timeLeft.hours} label="HOURS" />
                <CountdownCircle value={timeLeft.minutes} label="MINUTES" />
                <CountdownCircle value={timeLeft.seconds} label="SECONDS" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default UpcomingRaceSection;
