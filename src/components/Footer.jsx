import React from "react";
import darkLogo from "../assets/images/resources/logo-dark.png";

export default function Footer() {
  const [scrollBtn, setScrollBtn] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => setScrollBtn(window.scrollY > 70);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <div>
      <footer className="site-footer">
        <div className="site-footer__upper">
          <div className="container">
            <div className="row">
              <div className="col-lg-3">
                <div className="footer-widget footer-widget__about">
                  <img
                    src={darkLogo}
                    width="119"
                    alt="TrackingbyGTM"
                    className="footer-widget__logo"
                  />
                  <p className="footer-widget__contact">
                    <a href="tel:+8801749827904">+880 1749-827904</a>
                  </p>
                  <p className="footer-widget__contact">
                    <a href="mailto:office.tbgtm@gmail.com">
                      office.tbgtm@gmail.com
                    </a>
                  </p>
                  <p className="footer-widget__contact">
                    Dhaka, Bangladesh <br /> Available worldwide (remote)
                  </p>
                </div>
              </div>
              <div className="col-lg-6 d-flex justify-content-between footer-widget__links-wrap">
                <div className="footer-widget">
                  <h3 className="footer-widget__title">Explore</h3>
                  <ul className="footer-widget__links list-unstyled">
                    <li><a href="#features">About</a></li>
                    <li><a href="#pricing">Our Team</a></li>
                    <li><a href="#features">Features</a></li>
                    <li><a href="/news">Blog</a></li>
                    <li><a href="#video">How It Works</a></li>
                  </ul>
                </div>
                <div className="footer-widget">
                  <h3 className="footer-widget__title">Services</h3>
                  <ul className="footer-widget__links list-unstyled">
                    <li><a href="#features">Google Ads</a></li>
                    <li><a href="#features">Meta Ads &amp; CAPI</a></li>
                    <li><a href="#features">TikTok Ads &amp; Events API</a></li>
                    <li><a href="#features">Server-Side Tracking (GTM)</a></li>
                  </ul>
                </div>
                <div className="footer-widget">
                  <h3 className="footer-widget__title">Links</h3>
                  <ul className="footer-widget__links list-unstyled">
                    <li><a href="#none">Help</a></li>
                    <li><a href="#none">Support</a></li>
                    <li><a href="#none">Clients</a></li>
                    <li><a href="mailto:office.tbgtm@gmail.com">Contact</a></li>
                  </ul>
                </div>
              </div>
              <div className="col-lg-3">
                <div className="footer-widget">
                  <div className="site-footer__social">
                    <a href="https://www.facebook.com" aria-label="Facebook"><i className="fa fa-facebook-square"></i></a>
                    <a href="https://www.linkedin.com" aria-label="LinkedIn"><i className="fa fa-linkedin"></i></a>
                    <a href="https://www.instagram.com" aria-label="Instagram"><i className="fa fa-instagram"></i></a>
                    <a href="https://trackingbygtm.com/" aria-label="Website"><i className="fa fa-globe"></i></a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="site-footer__bottom">
          <div className="container">
            <div className="inner-container text-center">
              <p className="site-footer__copy">
                &copy; copyright {new Date().getFullYear()} by{" "}
                <a href="https://trackingbygtm.com/">TrackingbyGTM</a> — Arif Hossain
              </p>
            </div>
          </div>
        </div>
      </footer>

      <div
        onClick={scrollTop}
        onKeyDown={scrollTop}
        role="button"
        tabIndex="0"
        className="scroll-to-target scroll-to-top"
        style={{ display: scrollBtn ? "block" : "none" }}
      >
        <i className="fa fa-angle-up"></i>
      </div>
    </div>
  );
}
