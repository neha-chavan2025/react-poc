import React, { useState } from "react";

export default function About() {

  const [mYStyle, setMystyle] = useState({
    color: "white",
    backgroundColor: "black"
  });

  const [btntext, setBtnText] = useState("Enable Light Mode");

  const toggleStyle = () => {
    if (mYStyle.color === "white") {
      setMystyle({
        color: "black",
        backgroundColor: "white"
      });
      setBtnText("Enable Dark Mode");
    } else {
      setMystyle({
        color: "white",
        backgroundColor: "black"
      });
      setBtnText("Enable Light Mode");
    }
  };

  return (
    <div className="container" style={mYStyle}>
      <h1>About Us</h1>

      <div className="accordion" id="accordionExample">

        <div className="accordion-item">
          <h2 className="accordion-header">
            <button
              className="accordion-button"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#collapseOne"
              aria-expanded="true"
              aria-controls="collapseOne"
              style={mYStyle}
            >
              Accordion Item #1
            </button>
          </h2>

          <div
            id="collapseOne"
            className="accordion-collapse collapse show"
            style={mYStyle}
            data-bs-parent="#accordionExample"
          >
            <div className="accordion-body" style={mYStyle}>
              <strong>This is the first item’s accordion body.</strong>
            </div>
          </div>
        </div>

        <div className="accordion-item">
          <h2 className="accordion-header">
            <button
              className="accordion-button collapsed"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#collapseTwo"
              aria-expanded="false"
              aria-controls="collapseTwo"
              style={mYStyle}
            >
              Accordion Item #2
            </button>
          </h2>

          <div
            id="collapseTwo"
            className="accordion-collapse collapse"
            style={mYStyle}
            data-bs-parent="#accordionExample"
          >
            <div className="accordion-body" style={mYStyle}>
              <strong>This is the second item’s accordion body.</strong>
            </div>
          </div>
        </div>

        <div className="accordion-item">
          <h2 className="accordion-header">
            <button
              className="accordion-button collapsed"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#collapseThree"
              aria-expanded="false"
              aria-controls="collapseThree"
              style={mYStyle}
            >
              Accordion Item #3
            </button>
          </h2>

          <div
            id="collapseThree"
            className="accordion-collapse collapse"
            style={mYStyle}
            data-bs-parent="#accordionExample"
          >
            <div className="accordion-body" style={mYStyle}>
              <strong>This is the third item’s accordion body.</strong>
            </div>
          </div>
        </div>

        <div className="container my-3">
          <button onClick={toggleStyle} type="button" className="btn btn-primary">
            {btntext}
          </button>
        </div>

      </div>
    </div>
  );
}
