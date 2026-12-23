/* eslint-disable react/prop-types */
import { useId } from "react";
import { useLocation } from "react-router";
import { profile } from "../profile";


export default function ContentPage({ eyebrow, title, intro, children }) {
  const { pathname } = useLocation();
  const heading = useId();
  const Title = pathname!=="/" || eyebrow==="Home" ? "h1" : "h2";
  return (
    <section aria-labelledby={heading} data-scene={eyebrow} className="chapter">
      <div className="script">
        <p className="tag">{eyebrow==="Home" ? profile.role+" / "+profile.location : eyebrow}</p>
        <Title className="headline" id={heading}>{title}</Title>
        {intro && <p className="lead">{intro}</p>}
        {children}
      </div>
    </section>
  );
}
