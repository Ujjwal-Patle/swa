import React from "react";
import { Carousel } from "react-bootstrap";
import "./BenefitsCarousel.css";
import "./BrandColors.css";

// Import images directly from src/assets/features
import feature1 from "../assets/features/01.png";
import feature2 from "../assets/features/02.png";
import feature3 from "../assets/features/03.png";
import feature4 from "../assets/features/04.png";
import feature5 from "../assets/features/05.png";
import feature6 from "../assets/features/06.png";

const benefits = [
  {
    title: "Reopen unresolved complaint",
    description:
      "Citizens can reopen the complaint if they are not satisfied with the resolution.",
    image: feature1,
  },
  {
    title: "Track complaint status",
    description: "Easily track the progress of your complaint in real time.",
    image: feature2,
  },
  {
    title: "Faster resolution",
    description: "Complaints are addressed quickly with proper accountability.",
    image: feature3,
  },
  {
    title: "Improved transparency",
    description: "All actions are logged and visible to citizens.",
    image: feature4,
  },
  {
    title: "Direct communication",
    description:
      "Communicate directly with assigned officials for updates.",
    image: feature5,
  },
  {
    title: "Community involvement",
    description:
      "Citizens and volunteers can collaborate for better cleanliness.",
    image: feature6,
  },
];

const BenefitsCarousel = () => {
  return (
    <div className="benefits-carousel-container">
      <h2 className="text-center mb-2 benefits-title benefits-brand-color">
        Benefits to Citizens
      </h2>
      <p className="text-center mb-4 benefits-subtitle">
        A transparent and accountable system of grievance redressal
      </p>

      <Carousel indicators={false} interval={3000} controls={true} pause="hover">
        {benefits.map((benefit, index) => (
          <Carousel.Item key={index}>
            <div className="benefit-slide text-center">
              <img
                src={benefit.image}
                alt={benefit.title}
                className="benefit-image"
              />
              <h3 className="benefit-title benefits-brand-color mt-3">{benefit.title}</h3>
              <p className="benefit-description benefits-brand-color">{benefit.description}</p>
            </div>
          </Carousel.Item>
        ))}
      </Carousel>
    </div>
  );
};

export default BenefitsCarousel;
