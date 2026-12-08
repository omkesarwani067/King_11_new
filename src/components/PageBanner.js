import React from "react";
import { Link } from "react-router-dom";
import "./PageBanner.css";

const PageBanner = ({
  backgroundImage,
  title = "About Us",
  homeLink = "/",
  homeText = "Home",
  currentPage,
}) => {
  return (
    <section
      className="page-banner"
      style={{ backgroundImage: `url(${backgroundImage})` }}
    >
      <div className="page-banner-overlay" aria-hidden="true"></div>

      <div className="page-banner-content">
        <h1 className="page-banner-title">{title}</h1>

        <nav className="page-banner-breadcrumb" aria-label="Breadcrumb">
          <Link to={homeLink}>{homeText}</Link>
          <span className="page-banner-separator" aria-hidden="true">
            &gt;
          </span>
          <span className="page-banner-current">{currentPage || title}</span>
        </nav>

        <div className="page-banner-line-wrapper" aria-hidden="true">
          <span className="page-banner-line"></span>
        </div>
      </div>
    </section>
  );
};

export default PageBanner;