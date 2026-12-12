import React from "react";
import BannerMoc from "../assets/images/mocs/banner-moc-1-1.png";

const Banner = () => {
  return (
    <section className="banner-one" id="banner">
      <span className="banner-one__shape-1"></span>
      <span className="banner-one__shape-2"></span>
      <span className="banner-one__shape-3"></span>
      <span className="banner-one__shape-4"></span>
      <div className="container">
        <div className="banner-one__moc">
          <img src={BannerMoc} alt="alter text" />
        </div>
        <div className="row">
          <div className="col-xl-6 col-lg-8">
            <div className="banner-one__content">
              <h3 className="banner-one__title">
                Accurate Tracking. <br />
                <span>Profitable</span> Growth. <br />
              </h3>
              <p className="banner-one__text">
                TrackingbyGTM helps brands scale with Google Ads, Meta Ads and
                TikTok Ads — backed by server-side conversion tracking
                (GTM Server, Meta CAPI &amp; Enhanced Conversions) so every
                conversion is measured accurately.
              </p>
              <a href="#pricing" className="banner-one__btn thm-btn ">
                <span>Get Started</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
export default Banner;
