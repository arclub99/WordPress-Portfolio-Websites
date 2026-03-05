import React from "react";

const CourseCard = ({ image, title, link }) => {
  return (
    <a href={link} className="course-card">
      <img src={image} alt={title} />
      <h3 className="course-title">{title}</h3>
    </a>
  );
};

export default CourseCard;