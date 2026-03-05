import React from "react";
import CourseCard from "../components/CourseCard";
import img1 from "../assets/img1.jpg";
import img2 from "../assets/img2.jpg";
import img3 from "../assets/img3.jpg";
import "../CourseCard.css";

const Home = () => {
  return (
    <div className="course-grid">
      <CourseCard
        image={img1}
        title="কনটেন্ট রাইটিং কোর্স"
        link="/course1"
      />
      <CourseCard
        image={img2}
        title="কনটেন্ট রাইটিং এর হাতেখড়ি"
        link="/course2"
      />
      <CourseCard
        image={img3}
        title="AI দক্ষতা"
        link="/course3"
      />
    </div>
  );
};

export default Home;