import React from "react";
import bgImage from "../assets/images/background/cta-one-bg.png";
import mocImage from "../assets/images/mocs/cta-moc-1-1.png";
const CallToAction = () => {
  return (
    <section className="cta-one">
      <img src={bgImage} className="cta-one__bg" alt="alter text" />
      <div className="container">
        <img src={mocImage} className="cta-one__moc" alt="alter text" />
        <div className="row justify-content-lg-end">
          <div className="col-lg-6">
            <div className="cta-one__content">
              <i className="cta-one__icon dimon-icon-data1"></i>
              <div className="block-title text-left">
                <h2 className="block-title__title">
                  Server-Side <span>Tracking</span> That Recovers Lost Conversions.
                </h2>
              </div>
              <div className="cta-one__text">
                <p>
                  First-party server-side tagging via Google Tag Manager Server Container recovers conversions lost to ad blockers and iOS restrictions — and improves Event Match Quality across every ad platform.
                </p>
              </div>
              <ul className="list-unstyled">
                <li>
                  <i className="fa fa-check"></i>Meta CAPI with event deduplication
                </li>
                <li>
                  <i className="fa fa-check"></i>Google Enhanced Conversions & GA4 ecommerce schemas
                </li>
                <li>
                  <i className="fa fa-check"></i>TikTok Events API purchase attribution
                </li>
              </ul>
              <a href="#none" className="thm-btn">
                <span>Get Started</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
export default CallToAction;