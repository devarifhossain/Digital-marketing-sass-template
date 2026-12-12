import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import bgImage from "../assets/images/background/app-shot-bg.png";
import appshot1 from "../assets/images/app-shots/app-shot-1-1.jpg";
import appshot2 from "../assets/images/app-shots/app-shot-1-2.jpg";
import appshot3 from "../assets/images/app-shots/app-shot-1-3.jpg";
import appshot4 from "../assets/images/app-shots/app-shot-1-4.jpg";
import appshot5 from "../assets/images/app-shots/app-shot-1-5.jpg";

const shots = [appshot1, appshot2, appshot3, appshot4, appshot5];

const Screenshots = () => (
  <section className="app-shot-one" id="screenshots">
    <img src={bgImage} alt="alter text" className="app-shot-one__bg" />
    <div className="container-fluid">
      <div className="block-title text-center">
        <h2 className="block-title__title">
          Checkout Our App <br /> <span>Interface</span> Screenshots.
        </h2>
      </div>
      <div className="app-shot-one__carousel">
        <Swiper
          modules={[Autoplay]}
          slidesPerView={5}
          loop
          speed={1000}
          spaceBetween={30}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          breakpoints={{
            1499: { slidesPerView: 5 },
            991: { slidesPerView: 3 },
            767: { slidesPerView: 3 },
            575: { slidesPerView: 2 },
          }}
        >
          {[...shots, ...shots, ...shots].map((src, i) => (
            <SwiperSlide key={i}>
              <div className="item">
                <img src={src} alt="" />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  </section>
);
export default Screenshots;
