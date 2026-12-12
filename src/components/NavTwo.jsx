import React from "react";
import logoLight from "../assets/images/resources/logo-light.png";

export default function NavTwo() {
  const [sticky, setSticky] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 70) {
        setSticky(true);
      } else if (window.scrollY < 70) {
        setSticky(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const [mobileOpen, setMobileOpen] = React.useState(false);
  const toggleMobile = () => setMobileOpen((v) => !v);

  return (
    <header className="site-header site-header__header-one site-header__header-two ">
      <nav
        className={`navbar navbar-expand-lg navbar-light header-navigation stricky ${
          sticky ? "stricked-menu stricky-fixed" : ""
        }`}
      >
        <div className="container clearfix">
          <div className="logo-box clearfix">
            <a className="navbar-brand" href="/">
              <img
                src={logoLight}
                className="main-logo"
                width="119"
                alt="alter text"
              />
            </a>
            <button className="menu-toggler" onClick={toggleMobile} data-target=".main-navigation">
              <span className="fa fa-bars"></span>
            </button>
          </div>
          <div className="main-navigation" style={mobileOpen ? { display: "block" } : undefined}>
            <ul className=" one-page-scroll-menu navigation-box">
              <li className="current scrollToLink">
                <a href="/">Home</a>
                <ul className="sub-menu">
                  <li>
                    <a href="/">Home 01</a>
                  </li>
                  <li>
                    <a href="/index-2">Home 02</a>
                  </li>
                  <li>
                    <a href="#none">Header Versions</a>
                    <ul className="sub-menu">
                      <li>
                        <a href="/">Header 01</a>
                      </li>
                      <li>
                        <a href="/index-2">Header 02</a>
                      </li>
                    </ul>
                  </li>
                </ul>
              </li>
              <li className="scrollToLink">
                <a href="#features">Features</a>
              </li>
              <li className="scrollToLink">
                <a href="#video">Video</a>
              </li>
              <li className="scrollToLink">
                <a href="#pricing">Pricing</a>
              </li>
              <li className="scrollToLink">
                <a href="#screenshots">App Screenshots</a>
              </li>
              <li className="scrollToLink">
                <a href="#news">News</a>
                <ul className="sub-menu">
                  <li>
                    <a href="/news">News</a>
                  </li>
                  <li>
                    <a href="/news-details">News Details</a>
                  </li>
                </ul>
              </li>
            </ul>
          </div>
          <div className="right-side-box">
            <a className="thm-btn header__cta-btn" href="#none">
              <span>Login</span>
            </a>
          </div>
        </div>
      </nav>
    </header>
  );
}