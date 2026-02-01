import React from "react";
import "./Title.css";

function Title({ title, subTitle }) {
  return (
    <div className="titles">
      <h2 className="tracking-wide">{title}</h2>
      <div className="bar"></div>
      <p className="tracking-wide">{subTitle}</p>
    </div>
  );
}

export default Title;
