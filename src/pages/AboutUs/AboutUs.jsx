import React from 'react';
import './AboutUs.css';

const AboutUs = () => {
  return (
    <div className="about-page">
      <section className="about-hero">
        <div className="container">
          <div className="about-hero__header">
            <div className="about-hero__white-box">
              <span className="about-hero__label">ABOUT US</span>
              <h1 className="about-hero__title">We are a team of <br />content writers who <br /> share their learnings</h1>
            </div>
            <div className="about-hero__description">
              <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
              </p>
            </div>
          </div>

          <div className="about-hero__visual">
            <img src="/src/assets/about-team.svg" alt="Team" className="about-hero__img" />
            
            <div className="about-hero__stats">
              <div className="stat-item">
                <h2>12+</h2>
                <p>Blogs Published</p>
              </div>
              <div className="stat-item">
                <h2>18K+</h2>
                <p>Views on Finsweet</p>
              </div>
              <div className="stat-item">
                <h2>30K+</h2>
                <p>Total active Users</p>
              </div>
            </div>

            <div className="about-hero__decor">
              <div className="decor-yellow"></div>
              <div className="decor-purple"></div>
            </div>
          </div>
        </div>
      </section>

      <section className="about-mission">
        <div className="container about-mission__container">
          <div className="mission-card">
            <span className="mission-card__label">OUR MISSION</span>
            <h3 className="mission-card__title">Creating valuable content for creatives all around the world</h3>
            <p className="mission-card__text">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Non blandit massa enim nec. Scelerisque viverra mauris in aliquam sem. At risus viverra adipiscing at in tellus.
            </p>
          </div>
          <div className="mission-card">
            <span className="mission-card__label">OUR VISION</span>
            <h3 className="mission-card__title">A platform that empowers individuals to improve</h3>
            <p className="mission-card__text">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Non blandit massa enim nec. Scelerisque viverra mauris in aliquam sem. At risus viverra adipiscing at in tellus.
            </p>
          </div>
        </div>
      </section>

<section className="about-team">
  <div className="container about-team__container">
    <div className="about-team__content">
      <h2 className="about-team__title">Our team of creatives</h2>
      <h4 className="about-team__subtitle">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt.
      </h4>
      <p className="about-team__text">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
      </p>
    </div>
    <div className="about-team__image-wrapper">
      <img src="/src/assets/team-creatives.svg" alt="Our Team" className="about-team__img" />
      <div className="about-team__decor-shape"></div>
    </div>
  </div>
</section>

<section className="about-story">
  <div className="container about-story__container">
    <div className="about-story__image-wrapper">
      <img src="/src/assets/story-image.svg" alt="Our Story" className="about-story__img" />
      <div className="about-story__decor-circle"></div>
    </div>
    
    <div className="about-story__content">
      <h2 className="about-story__title">Why we started this blog</h2>
      <h4 className="about-story__subtitle">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt.
      </h4>
      <p className="about-story__text">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
      </p>
    </div>
  </div>
</section>


        <section className="authors">
  <div className="container">
    <h2 className="authors__title">List of Authors</h2>
    <div className="authors__grid">
      
      
      <div className="author-card">
        <div className="author-card__image">
          <img src="/src/assets/author-1.svg" alt="Floyd Miles" />
        </div>
        <h3 className="author-card__name">Floyd Miles</h3>
        <p className="author-card__role">Content Writer @Company</p>
        <div className="author-card__socials">
          <a href="#"><img src="/src/assets/facebook.svg" alt="fb" /></a>
          <a href="#"><img src="/src/assets/twitter.svg" alt="tw" /></a>
          <a href="#"><img src="/src/assets/instagram.svg" alt="inst" /></a>
          <a href="#"><img src="/src/assets/linkedin.svg" alt="in" /></a>
        </div>
      </div>

      
      <div className="author-card">
        <div className="author-card__image">
          <img src="/src/assets/author-2.svg" alt="Dianne Russell" />
        </div>
        <h3 className="author-card__name">Dianne Russell</h3>
        <p className="author-card__role">Content Writer @Company</p>
        <div className="author-card__socials">
          <a href="#"><img src="/src/assets/facebook.svg" alt="fb" /></a>
          <a href="#"><img src="/src/assets/twitter.svg" alt="tw" /></a>
          <a href="#"><img src="/src/assets/instagram.svg" alt="inst" /></a>
          <a href="#"><img src="/src/assets/linkedin.svg" alt="in" /></a>
        </div>
      </div>

      
      <div className="author-card">
        <div className="author-card__image">
          <img src="/src/assets/author-3.svg" alt="Jenny Wilson" />
        </div>
        <h3 className="author-card__name">Jenny Wilson</h3>
        <p className="author-card__role">Content Writer @Company</p>
        <div className="author-card__socials">
          <a href="#"><img src="/src/assets/facebook.svg" alt="fb" /></a>
          <a href="#"><img src="/src/assets/twitter.svg" alt="tw" /></a>
          <a href="#"><img src="/src/assets/instagram.svg" alt="inst" /></a>
          <a href="#"><img src="/src/assets/linkedin.svg" alt="in" /></a>
        </div>
      </div>

     
      <div className="author-card">
        <div className="author-card__image">
          <img src="/src/assets/author-4.svg" alt="Leslie Alexander" />
        </div>
        <h3 className="author-card__name">Leslie Alexander</h3>
        <p className="author-card__role">Content Writer @Company</p>
        <div className="author-card__socials">
          <a href="#"><img src="/src/assets/facebook.svg" alt="fb" /></a>
          <a href="#"><img src="/src/assets/twitter.svg" alt="tw" /></a>
          <a href="#"><img src="/src/assets/instagram.svg" alt="inst" /></a>
          <a href="#"><img src="/src/assets/linkedin.svg" alt="in" /></a>
        </div>
      </div>

      
      <div className="author-card">
        <div className="author-card__image">
          <img src="/src/assets/author-5.svg" alt="Guy Hawkins" />
        </div>
        <h3 className="author-card__name">Guy Hawkins</h3>
        <p className="author-card__role">Content Writer @Company</p>
        <div className="author-card__socials">
          <a href="#"><img src="/src/assets/facebook.svg" alt="fb" /></a>
          <a href="#"><img src="/src/assets/twitter.svg" alt="tw" /></a>
          <a href="#"><img src="/src/assets/instagram.svg" alt="inst" /></a>
          <a href="#"><img src="/src/assets/linkedin.svg" alt="in" /></a>
        </div>
      </div>

      
      <div className="author-card">
        <div className="author-card__image">
          <img src="/src/assets/author-6.svg" alt="Eleanor Pena" />
        </div>
        <h3 className="author-card__name">Eleanor Pena</h3>
        <p className="author-card__role">Content Writer @Company</p>
        <div className="author-card__socials">
          <a href="#"><img src="/src/assets/facebook.svg" alt="fb" /></a>
          <a href="#"><img src="/src/assets/twitter.svg" alt="tw" /></a>
          <a href="#"><img src="/src/assets/instagram.svg" alt="inst" /></a>
          <a href="#"><img src="/src/assets/linkedin.svg" alt="in" /></a>
        </div>
      </div>

      
      <div className="author-card">
        <div className="author-card__image">
          <img src="/src/assets/author-7.svg" alt="Robert Fox" />
        </div>
        <h3 className="author-card__name">Robert Fox</h3>
        <p className="author-card__role">Content Writer @Company</p>
        <div className="author-card__socials">
          <a href="#"><img src="/src/assets/facebook.svg" alt="fb" /></a>
          <a href="#"><img src="/src/assets/twitter.svg" alt="tw" /></a>
          <a href="#"><img src="/src/assets/instagram.svg" alt="inst" /></a>
          <a href="#"><img src="/src/assets/linkedin.svg" alt="in" /></a>
        </div>
      </div>

     
      <div className="author-card">
        <div className="author-card__image">
          <img src="/src/assets/author-8.svg" alt="Jacob Jones" />
        </div>
        <h3 className="author-card__name">Jacob Jones</h3>
        <p className="author-card__role">Content Writer @Company</p>
        <div className="author-card__socials">
          <a href="#"><img src="/src/assets/facebook.svg" alt="fb" /></a>
          <a href="#"><img src="/src/assets/twitter.svg" alt="tw" /></a>
          <a href="#"><img src="/src/assets/instagram.svg" alt="inst" /></a>
          <a href="#"><img src="/src/assets/linkedin.svg" alt="in" /></a>
        </div>
      </div>

    </div>
  </div>
</section>

        <section className="join-us">
  <div className="container">
    <div className="join-us__content">
      <h2 className="join-us__title">
        Join our team to be a part of our story
      </h2>
      <p className="join-us__text">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt.
      </p>
      <button className="join-us__btn">Join Now</button>
    </div>
  </div>
</section>

    </div>
  );
};

export default AboutUs;