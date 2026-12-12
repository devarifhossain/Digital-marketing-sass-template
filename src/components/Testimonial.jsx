import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import testiImage1 from "../assets/images/resources/testi-1-1.png";

const testimonials = [
  {
    text: "I needed help with Google Analytics 4 and GTM integration for my WordPress site, and Tracking_by_gtm exceeded my expectations. They explained everything clearly and made the whole process easy to understand. Great service!",
    name: "Happy Client",
    role: "GA4 & GTM Setup",
  },
  {
    text: "Very professional and knowledgeable! I hired Tracking_by_gtm to handle my Google Ads conversion tracking and GA4 setup. Everything was done perfectly, and I'm already seeing improvements in my campaigns. Will definitely hire again.",
    name: "Happy Client",
    role: "Google Ads Tracking",
  },
  {
    text: "Tracking_by_gtm is my go-to expert for all things Google Analytics and Tag Manager. I've worked with them on multiple projects and they always deliver excellent results. Super easy to work with and highly reliable!",
    name: "Happy Client",
    role: "Web Analytics",
  },
];

const Testimonial = () => {
  const swiperRef = React.useRef(null);
  const goNext = () => swiperRef.current?.slideNext();
  const goPrev = () => swiperRef.current?.slidePrev();

  return (
    <section className="testimonials-one">
      <div className="container">
        <div className="block-title text-center">
          <h2 className="block-title__title">
            What Our <span>Clients</span> Say <br /> About Us.
          </h2>
        </div>
        <div className="testimonials-one__carousel-outer">
          <div className="testimonials-one__carousel">
            <Swiper
              modules={[Autoplay]}
              onSwiper={(s) => (swiperRef.current = s)}
              loop
              speed={1000}
              autoplay={{ delay: 4000, disableOnInteraction: false }}
              slidesPerView={1}
            >
              {testimonials.map((t) => (
                <SwiperSlide key={t.name + t.role}>
                  <div className="item">
                    <div className="testimonials-one__single">
                      <div className="testimonials-one__inner">
                        <p>{t.text}</p>
                        <h3>{t.name}</h3>
                        <span>{t.role}</span>
                        <img src={testiImage1} alt="alter text" />
                      </div>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
          <div className="testimonials-one__carousel__shape-one"></div>
          <div className="testimonials-one__carousel__shape-two"></div>
          <div className="testimonials-one__nav">
            <div onClick={goPrev} onKeyDown={goPrev} role="button" tabIndex="-1" className="testimonials-one__nav-left">
              <i className="dimon-icon-left-arrow"></i>
            </div>
            <div onClick={goNext} onKeyDown={goNext} role="button" tabIndex="-1" className="testimonials-one__nav-right">
              <i className="dimon-icon-right-arrow"></i>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
export default Testimonial;
