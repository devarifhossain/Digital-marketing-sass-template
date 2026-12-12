import React from "react";
import CountUp from "react-countup";

const stats = [
  { end: 250, suffix: "+", label: "Tracking setups" },
  { end: 120, suffix: "+", label: "Ad accounts managed" },
  { end: 98, suffix: "%", label: "Event match quality gains" },
  { end: 40, suffix: "+", label: "Happy clients" },
];

export default function Counter() {
  const [started, setStarted] = React.useState(false);
  const ref = React.useRef(null);

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          obs.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section className="fact-one">
      <div className="container">
        <div className="block-title text-center">
          <h2 className="block-title__title">
            Trusted by <span>Brands</span> <br /> Worldwide.
          </h2>
        </div>
        <div className="row" ref={ref}>
          {stats.map((s) => (
            <div key={s.label} className="col-lg-3 col-md-6 col-sm-12 wow fadeInUp" data-wow-duration="1500ms">
              <div className="fact-one__single">
                <div className="fact-one__inner">
                  <h3 className="fact-one__count">
                    <CountUp end={started ? s.end : 0} suffix={s.suffix} duration={2} />
                  </h3>
                  <p className="fact-one__text">{s.label}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
