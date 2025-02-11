import React from 'react';
import './LegendsFamilySection.css';

const LegendsFamilySection = () => {
  return (
    <div className="legends-family-wrapper">
      <section className="section section-family driven-by-legends">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-xl-9 col-md-10">
              <h2 className="typography-stories-headline section-title">
                Driven by legends
              </h2>
              <p className="typography-stories-intro">
                aerpace racers go much deeper than just a logo on the windshield. We have been passionately committed to put thrills on the track of motorsports for over 35 years now.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-family driver-profile">
        <div className="container">
          <div className="family-items">
            <div className="family-item">
              <figure className="image-family image-family--takale"></figure>
            </div>
            <div className="family-item">
              <div className="family-item-copy">
                <h4 className="typography-eyebrow">Sanjay Takale</h4>
                <h3 className="typography-tagline">The prodigious driver</h3>
                <p>Born in Manjri village, India, in the year 1968, Sanjay Takale caught the racing bug at a young age from watching motor racing events on a black and white TV.</p>
                <p>The small start into a big career. Starting in the typical style, Mr Takale spent fourteen years racing motorbike's professionally before moving into rally motorsports in 2012 and hasn't looked back since. Winning the Asia-Pacific Rally Championship in his first season, one of the greatest stories in motorsport had already began. He also landed many wins in the rallies of New Zealand, Australia, New Caledonia, France and Japan in the same year.</p>
                <p>In 2011, he won the Asia Cross Country Rally before securing further seven podiums in 2012. He finished third in 2017's Asia Cup, including Malaysia Championship, in which he finished second in his class. In 2018, Mr Takale switched to WRC, claiming second in the Thailand 4x4 Championship and sixth, and seventh in Rally of Tallin & Talsi. He has secured 42 podiums from 48 rallies.</p>
                <p>Alongside driving for aerpace racers team, the 54-year-old is also Chief Advisory Officer, playing a pivotal role in developing aerpace's futuristic transportation system. Sanjay Takale joined the aerpace racers family in 2021. He made his debut for the aerpace racers team at the FIA Motorsport Games, 2022 in France.</p>
              </div>
            </div>
          </div>

          <div className="badges">
            <div className="badge">
              <div className="badge-value">53</div>
              <div className="badge-label">Rallies</div>
            </div>
            <div className="badge">
              <div className="badge-value">43</div>
              <div className="badge-label">Podiums</div>
            </div>
            <div className="badge">
              <div className="badge-value">APRC</div>
              <div className="badge-label">Winner</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LegendsFamilySection;
