import React from 'react';
import { Carousel } from 'react-bootstrap';
import './Testimonials.css';
import './BrandColors.css';

const Testimonials = () => {
  return (
    <section className="testimonials-section">
      <h2 className="testimonials-title testimonials-brand-color mb-4">What People Say</h2>
      <Carousel className="custom-carousel" indicators={false}>
        <Carousel.Item>
          <div className="testimonial-slide">
            <p className="testimonial-text">
              "SwachhSeva made it so easy to report sanitation issues in my area.
              The response was quick and effective!"
            </p>
            <p className="testimonial-author">- Priya Sharma</p>
          </div>
        </Carousel.Item>

        <Carousel.Item>
          <div className="testimonial-slide">
            <p className="testimonial-text">
              "I love how user-friendly the platform is. The map integration is fantastic."
            </p>
            <p className="testimonial-author">- Ramesh Patel</p>
          </div>
        </Carousel.Item>

        <Carousel.Item>
          <div className="testimonial-slide">
            <p className="testimonial-text">
              "Finally, a solution that connects citizens directly to authorities efficiently."
            </p>
            <p className="testimonial-author">- Anita Verma</p>
          </div>
        </Carousel.Item>
      </Carousel>
    </section>
  );
};

export default Testimonials;
