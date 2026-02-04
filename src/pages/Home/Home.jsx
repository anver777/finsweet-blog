import './Home.css';

const Home = () => {
  return (
    <main className="home">
      <section className="hero">
        <div className="container hero__container">
          <p className="hero__subtitle">Posted on <span>startup</span></p>
          <h1 className="hero__title">Step-by-step guide to choosing great font pairs</h1>
          <p className="hero__info">By <span>James West</span> | May 23, 2022</p>
          <p className="hero__description">
            Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident.
          </p>
          <button className="hero__btn">Read More &gt;</button>
        </div>
      </section>

      <section className="posts">
        <div className="container posts__container">
          <div className="posts__featured">
            <h2 className="posts__title">Featured Post</h2>
            <div className="posts__card-featured">
              <div className="posts__featured-img">
                <img src="/src/assets/featured.svg" alt="Featured Post" />
              </div>
              <div className="posts__featured-content">
                <p className="posts__meta">By <span>James West</span> | May 23, 2022</p>
                <h3 className="posts__featured-title">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.</h3>
                <p className="posts__text">Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.</p>
                <button className="hero__btn">Read More &gt;</button>
              </div>
            </div>
          </div>

          <div className="posts__all">
            <div className="posts__all-header">
              <h2 className="posts__title">All Posts</h2>
              <a href="/blog" className="posts__view-all">View All</a>
            </div>
            <div className="posts__list">
              {[1, 2, 3, 4].map((id) => (
                <div key={id} className="posts__item">
                  <p className="posts__meta">By <span>John Doe</span> | Aug 23, 2021</p>
                  <h4 className="posts__item-title">8 Fuji Mountain Bikes to Buy in 2021</h4>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="about">
        <div className="container about__container">
          <div className="about__decor">
            <div className="about__decor-white"></div>
            <div className="about__decor-yellow"></div>
            <div className="about__decor-purple"></div>
          </div>
          
          <div className="about__content">
            <div className="about__column">
              <p className="about__subtitle">ABOUT US</p>
              <h2 className="about__title">We are a community of content writers who share their learnings</h2>
              <p className="about__text">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
              <a href="/about" className="about__link">Read More &gt;</a>
            </div>

            <div className="about__column">
              <p className="about__subtitle">OUR MISSION</p>
              <h2 className="about__title">Creating valuable content for creatives all around the world</h2>
              <p className="about__text">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
            </div>
          </div>
        </div>
      </section>

              <section className="categories">
  <div className="container">
    <h2 className="categories__main-title">Choose A Catagory</h2>
    <div className="categories__list">
      
      <div className="categories__item">
        <div className="categories__icon">
          <img src="/src/assets/icons/business.svg" alt="Business" />
        </div>
        <h3 className="categories__title">Business</h3>
        <p className="categories__text">Lorem ipsum dolor sit amet, consectetuer adipiscing elit.</p>
      </div>

      <div className="categories__item "> 
        <div className="categories__icon">
          <img src="/src/assets/icons/startup.svg" alt="Startup" />
        </div>
        <h3 className="categories__title">Startup</h3>
        <p className="categories__text">Lorem ipsum dolor sit amet, consectetuer adipiscing elit.</p>
      </div>

      <div className="categories__item">
        <div className="categories__icon">
          <img src="/src/assets/icons/economy.svg" alt="Economy" />
        </div>
        <h3 className="categories__title">Economy</h3>
        <p className="categories__text">Lorem ipsum dolor sit amet, consectetuer adipiscing elit.</p>
      </div>

      <div className="categories__item">
        <div className="categories__icon">
          <img src="/src/assets/icons/tech.svg" alt="Technology" />
        </div>
        <h3 className="categories__title">Technology</h3>
        <p className="categories__text">Lorem ipsum dolor sit amet, consectetuer adipiscing elit.</p>
      </div>

    </div>
  </div>
</section>
  
             <section className="special">
  <div className="container special__container">
    <div className="special__image">
      <img src="/src/assets/special.svg" alt="Why we started" />
    </div>
    
    <div className="special__content">
      <p className="special__subtitle">WHY WE STARTED</p>
      <h2 className="special__title">It started out as a simple idea and evolved into our passion</h2>
      <p className="special__description">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip.
      </p>
      <button className="hero__btn">Discover our story &gt;</button>
    </div>
  </div>
</section>


              <section className="authors">
  <div className="container">
    <h2 className="authors__main-title">List of Authors</h2>
    <div className="authors__list">
      
     
      <div className="authors__item">
        <img src="/src/assets/author-1.svg" alt="Floyd Miles" className="authors__img" />
        <h3 className="authors__name">Floyd Miles</h3>
        <p className="authors__role">Content Writer @Company</p>

                <div className="authors__socials">
          <a href="#"><img src="/src/assets/icons/facebook.svg" alt="fb" /></a>
          <a href="#"><img src="/src/assets/icons/twitter.svg" alt="tw" /></a>
          <a href="#"><img src="/src/assets/icons/instagram.svg" alt="inst" /></a>
          <a href="#"><img src="/src/assets/icons/linkedin.svg" alt="in" /></a>
        </div>

      </div>

  

      
      <div className="authors__item active">
        <img src="/src/assets/author-2.svg" alt="Guy Hawkins" className="authors__img" />
        <h3 className="authors__name">Guy Hawkins</h3>
        <p className="authors__role">Content Writer @Company</p>

           <div className="authors__socials">
          <a href="#"><img src="/src/assets/icons/facebook.svg" alt="fb" /></a>
          <a href="#"><img src="/src/assets/icons/twitter.svg" alt="tw" /></a>
          <a href="#"><img src="/src/assets/icons/instagram.svg" alt="inst" /></a>
          <a href="#"><img src="/src/assets/icons/linkedin.svg" alt="in" /></a>
        </div>

      </div>

      
      <div className="authors__item">
        <img src="/src/assets/author-3.svg" alt="Jenny Wilson" className="authors__img" />
        <h3 className="authors__name">Jenny Wilson</h3>
        <p className="authors__role">Content Writer @Company</p>

           <div className="authors__socials">
          <a href="#"><img src="/src/assets/icons/facebook.svg" alt="fb" /></a>
          <a href="#"><img src="/src/assets/icons/twitter.svg" alt="tw" /></a>
          <a href="#"><img src="/src/assets/icons/instagram.svg" alt="inst" /></a>
          <a href="#"><img src="/src/assets/icons/linkedin.svg" alt="in" /></a>
        </div>

      </div>

      
      <div className="authors__item">
        <img src="/src/assets/author-4.svg" alt="Robert Fox" className="authors__img" />
        <h3 className="authors__name">Robert Fox</h3>
        <p className="authors__role">Content Writer @Company</p>

           <div className="authors__socials">
          <a href="#"><img src="/src/assets/icons/facebook.svg" alt="fb" /></a>
          <a href="#"><img src="/src/assets/icons/twitter.svg" alt="tw" /></a>
          <a href="#"><img src="/src/assets/icons/instagram.svg" alt="inst" /></a>
          <a href="#"><img src="/src/assets/icons/linkedin.svg" alt="in" /></a>
        </div>

      </div>

    </div>
  </div>
</section>

<section className="featured">
  <div className="container featured__container">
    <div className="featured__text">
      <p className="featured__label">We are</p>
      <h3 className="featured__title">Featured in</h3>
    </div>
    <div className="featured__logos">
      <img src="/src/assets/logos/logo-1.svg" alt="logoipsum" />
      <img src="/src/assets/logos/logo-2.svg" alt="logoipsum" />
      <img src="/src/assets/logos/logo-3.svg" alt="logoipsum" />
      <img src="/src/assets/logos/logo-4.svg" alt="logoipsum" />
      <img src="/src/assets/logos/logo-5.svg" alt="logoipsum" />
    </div>
  </div>
</section>

<section className="testimonials">
  <div className="container testimonials__container">
    
    <div className="testimonials__info">
      <p className="testimonials__subtitle">TESTIMONIALS</p>
      <h2 className="testimonials__title">What people say about our blog</h2>
      <p className="testimonials__text">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.
      </p>
    </div>

    <div className="testimonials__content">
      <h3 className="testimonials__quote">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
      </h3>
      
      <div className="testimonials__footer">
        <div className="testimonials__author">
          <img src="/src/assets/testimonial-author.svg" alt="Jonathan Vallem" className="testimonials__author-img" />
          <div className="testimonials__author-info">
            <h4 className="testimonials__author-name">Jonathan Vallem</h4>
            <p className="testimonials__author-city">New york, USA</p>
          </div>
        </div>
        
        <div className="testimonials__nav">
          <button className="testimonials__arrow testimonials__arrow--prev">
            <img src="/src/assets/icons/arrow-left.svg" alt="prev" />
          </button>
          <button className="testimonials__arrow testimonials__arrow--next">
            <img src="/src/assets/icons/arrow-right.svg" alt="next" />
          </button>
        </div>
      </div>
    </div>

  </div>
</section>

                    <section className="join">
        <div className="container join__container">
          <h2 className="join__title">Join our team to be a part of our story</h2>
          <p className="join__text">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt.
          </p>
          <button className="hero__btn">Join Now</button>
        </div>
      </section>

    </main>
  ); 
};

export default Home;