import React from 'react';
import './Blog.css';

const Blog = () => {
  return (
    <div className="blog-page">
      <section className="blog-hero">
        <div className="container blog-hero__container">
          <div className="blog-hero__content">
            <p className="blog-hero__label">Featured Post</p>
            <h1 className="blog-hero__title">Step-by-step guide to choosing great font pairs</h1>
            <p className="blog-hero__meta">By <span>James West</span> | May 23, 2022</p>
            <p className="blog-hero__text">
              Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident.
            </p>
            <button className="hero__btn">Read More {'>'}</button>
          </div>
          <div className="blog-hero__image">
            <img src="/src/assets/blog-hero.svg" alt="Featured Post" />
          </div>
        </div>
      </section>


                <section className="all-posts">
  <div className="container">
    <h2 className="all-posts__heading">All posts</h2>
    <hr className="all-posts__divider" />
    
    <div className="all-posts__list">
      
      <div className="post-card">
        <div className="post-card__image">
          <img src="/src/assets/post-1.svg" alt="Design tips" />
        </div>
        <div className="post-card__content">
          <p className="post-card__category">Startup</p>
          <h3 className="post-card__title">Design tips for designers that cover everything you needd</h3>
          <p className="post-card__description">
            Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident.
          </p>
        </div>
      </div>

      
      <div className="post-card">
        <div className="post-card__image">
          <img src="/src/assets/post-2.svg" alt="Web design" />
        </div>
        <div className="post-card__content">
          <p className="post-card__category">BUSINESS</p>
          <h3 className="post-card__title">How to build rapport with your web design clients</h3>
          <p className="post-card__description">
            Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident.
          </p>
        </div>
      </div>

      
      <div className="post-card">
        <div className="post-card__image">
          <img src="/src/assets/post-3.svg" alt="Web design" />
        </div>
        <div className="post-card__content">
          <p className="post-card__category">Startup</p>
          <h3 className="post-card__title">Logo design trends to avoid in 2022</h3>
          <p className="post-card__description">
            Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident.
          </p>
        </div>
      </div>

      
      <div className="post-card">
        <div className="post-card__image">
          <img src="/src/assets/post-4.svg" alt="Web design" />
        </div>
        <div className="post-card__content">
          <p className="post-card__category">TECHNOLOGY</p>
          <h3 className="post-card__title">8 Figma design systems you can download for free today</h3>
          <p className="post-card__description">
            Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident.
          </p>
        </div>
      </div>

      
      <div className="post-card">
        <div className="post-card__image">
          <img src="/src/assets/post-1.svg" alt="Web design" />
        </div>
        <div className="post-card__content">
          <p className="post-card__category">ECONOMY</p>
          <h3 className="post-card__title">Font sizes in UI design: The complete guide to follow</h3>
          <p className="post-card__description">
            Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident.
          </p>
        </div>
      </div>
      
    </div>

    <div className="blog-pagination">
      <button className="pagination__btn prev">{'<'} Prev</button>
      <button className="pagination__btn next">Next {'>'}</button>
    </div>
  </div>
</section>

<section className="categories blog-categories">
  <div className="container">
    <h2 className="categories__title-main">All Categories</h2>
    <div className="categories__list">
      
      <div className="category-card">
        <div className="category-card__icon">
          <img src="/src/assets/icons/business.svg" alt="Business" />
        </div>
        <h3 className="category-card__title">Business</h3>
        <p className="category-card__text">Lorem ipsum dolor sit amet, consectetuer adipiscing elit.</p>
      </div>

      <div className="category-card active"> 
        <div className="category-card__icon">
          <img src="/src/assets/icons/startup.svg" alt="Startup" />
        </div>
        <h3 className="category-card__title">Startup</h3>
        <p className="category-card__text">Lorem ipsum dolor sit amet, consectetuer adipiscing elit.</p>
      </div>

      <div className="category-card">
        <div className="category-card__icon">
          <img src="/src/assets/icons/economy.svg" alt="Economy" />
        </div>
        <h3 className="category-card__title">Economy</h3>
        <p className="category-card__text">Lorem ipsum dolor sit amet, consectetuer adipiscing elit.</p>
      </div>

      <div className="category-card">
        <div className="category-card__icon">
          <img src="/src/assets/icons/tech.svg" alt="Technology" />
        </div>
        <h3 className="category-card__title">Technology</h3>
        <p className="category-card__text">Lorem ipsum dolor sit amet, consectetuer adipiscing elit.</p>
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
            <button className="join__btn">Join Now</button>
        </div>
        </section>


    </div>
    
  );
};

export default Blog;