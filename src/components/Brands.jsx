import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import brandImg from "../assets/images/resources/brand-1-1.png";

const Brands = () => (
  <div className="brand-one">
    <div className="container">
      <div className="brand-one__carousel">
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
          {Array.from({ length: 10 }).map((_, i) => (
            <SwiperSlide key={i}>
              <div className="item">
                <img src={brandImg} alt="" />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  </div>
);
export default Brands;
