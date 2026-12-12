import React, { useState } from "react";

export default function Pricing() {
  const [month, setMonth] = useState(true);
  const [year, setYear] = useState(false);

  const handleToggle = () => {
    if (month) {
      setYear(true);
      setMonth(false);
    }
    if (year) {
      setYear(false);
      setMonth(true);
    }
  };

  return (
    <section className="pricing-one" id="pricing">
      <div className="container">
        <div className="block-title text-center">
          <h2 className="block-title__title">
            Choose <span>Pricing Plans</span> Which <br /> Suits Your Needs.
          </h2>
        </div>
        <ul
          className="list-inline text-center switch-toggler-list"
          id="switch-toggle-tab"
        >
          <li className={month ? "month active" : "month"}>
            <a href="#none">Monthly</a>
          </li>
          <li>
            <div
              className={year ? "switch off" : "switch on"}
              role="button"
              tabIndex="-1"
              onClick={handleToggle}
              onKeyDown={handleToggle}
            >
              <span className="slider round"></span>
            </div>
          </li>
          <li className={year ? "year active" : "year"}>
            <a href="#none">Yearly</a>
          </li>
        </ul>
        <div className="tabed-content">
          {month === true ? (
            <div id="month">
              <div className="row pricing-one__price-row">
                <div
                  className="col-lg-4 animated fadeInUp"
                  data-wow-duration="1500ms"
                >
                  <div className="pricing-one__single text-center">
                    <h3>$20.00</h3>
                    <p>basic pack</p>
                    <ul className="list-unstyled">
                      <li>Extra features</li>
                      <li>Lifetime free support</li>
                      <li>Upgrate options</li>
                      <li>Full access</li>
                    </ul>
                    <a href="#none" className="thm-btn pricing-one__btn">
                      <span>Choose Plan</span>
                    </a>
                    <span className="tag-line">No hidden charges!</span>
                  </div>
                </div>
                <div
                  className="col-lg-4 animated fadeInDown"
                  data-wow-duration="1500ms"
                >
                  <div className="pricing-one__single text-center">
                    <h3>$30.00</h3>
                    <p>medium pack</p>
                    <ul className="list-unstyled">
                      <li>Extra features</li>
                      <li>Lifetime free support</li>
                      <li>Upgrate options</li>
                      <li>Full access</li>
                    </ul>
                    <a href="#none" className="thm-btn pricing-one__btn">
                      <span>Choose Plan</span>
                    </a>
                    <span className="tag-line">No hidden charges!</span>
                  </div>
                </div>
                <div
                  className="col-lg-4 animated fadeInUp"
                  data-wow-duration="1500ms"
                >
                  <div className="pricing-one__single text-center">
                    <h3>$40.00</h3>
                    <p>premium pack</p>
                    <ul className="list-unstyled">
                      <li>Extra features</li>
                      <li>Lifetime free support</li>
                      <li>Upgrate options</li>
                      <li>Full access</li>
                    </ul>
                    <a href="#none" className="thm-btn pricing-one__btn">
                      <span>Choose Plan</span>
                    </a>
                    <span className="tag-line">No hidden charges!</span>
                  </div>
                </div>
              </div>
            </div>
          ) : null}

          {year === true ? (
            <div id="year">
              <div className="row pricing-one__price-row">
                <div
                  className="col-lg-4 animated fadeInUp"
                  data-wow-duration="1500ms"
                >
                  <div className="pricing-one__single text-center">
                    <h3>$120.00</h3>
                    <p>basic pack</p>
                    <ul className="list-unstyled">
                      <li>Extra features</li>
                      <li>Lifetime free support</li>
                      <li>Upgrate options</li>
                      <li>Full access</li>
                    </ul>
                    <a href="#none" className="thm-btn pricing-one__btn">
                      <span>Choose Plan</span>
                    </a>
                    <span className="tag-line">No hidden charges!</span>
                  </div>
                </div>
                <div
                  className="col-lg-4 animated fadeInDown"
                  data-wow-duration="1500ms"
                >
                  <div className="pricing-one__single text-center">
                    <h3>$230.00</h3>
                    <p>medium pack</p>
                    <ul className="list-unstyled">
                      <li>Extra features</li>
                      <li>Lifetime free support</li>
                      <li>Upgrate options</li>
                      <li>Full access</li>
                    </ul>
                    <a href="#none" className="thm-btn pricing-one__btn">
                      <span>Choose Plan</span>
                    </a>
                    <span className="tag-line">No hidden charges!</span>
                  </div>
                </div>
                <div
                  className="col-lg-4 animated fadeInUp"
                  data-wow-duration="1500ms"
                >
                  <div className="pricing-one__single text-center">
                    <h3>$340.00</h3>
                    <p>premium pack</p>
                    <ul className="list-unstyled">
                      <li>Extra features</li>
                      <li>Lifetime free support</li>
                      <li>Upgrate options</li>
                      <li>Full access</li>
                    </ul>
                    <a href="#none" className="thm-btn pricing-one__btn">
                      <span>Choose Plan</span>
                    </a>
                    <span className="tag-line">No hidden charges!</span>
                  </div>
                </div>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}