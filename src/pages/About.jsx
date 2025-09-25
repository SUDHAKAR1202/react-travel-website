import React from "react";



import "./About.css";

export default function About() {
  return (
    <div>
      <div className="content-wrapper">

        <div className="left-section">
          <div className="image-card card-left">
           
               <img src="./trip.jpg" width="300" alt="trip" />

          </div>&nbsp;&nbsp;

          <div className="image-card card-right">
          <img src="./trek.jpg" width="300" height="300" alt="trek" />
          </div>


          <div className="success-years" >
            <div className="big-number">12</div>
            <div className="success-text">Successful Years</div>
          </div>
        </div>&nbsp;

        <div className="right-section">
          <h1>VACATIONS</h1>
          <h2>Embark on an Odisha Odyssey</h2>
          <h3>We Enhance Your Travel For Greater Enjoyment.</h3>

          <p className="description">
            Odisha Vacations: Your Gateway to Memorable Journeys in Odisha, India.
            <br /><br />
            Odisha Vacations, One Of The Fastest Growing Comprehensive Travel Tour Service Provider in Odisha is known for its exposure in detailing. For us sightseeing is not only seeing an attractive thing or place; it's about immersing yourself in nature, understanding the rich culture and traditions of the land. We let you enjoy with such a pleasure that your soul stays with us every time you explore with us. We pride ourselves on catering to diverse customer demands through customized packages tailored to your preferences. Beyond tour packages, we provide comprehensive travel and accommodation solutions. Prepare for the journey of a lifetime as tourists from around the globe embark on unforgettable temple and beach cruises.
            <br /><br />
            Our dedicated staff prioritizes every whim of our valued customers, leaving no stone unturned to fulfill your wishes. We offer enticing packages at exceptionally competitive rates. Our tour division has uncovered hidden gems throughout Odisha, offering travelers exclusive eco-friendly experiences. Discover Odisha with us, where every moment is a revelation.
          </p>

        </div>
      </div>

      <div className="about-us-container">


        <div className="about-section">
          <img src="./mission.png" alt="mission" />
          <h3 className="subsection-header">Our Mission</h3>
          <div className="subsection-content">
            <p>Empowering individuals and businesses to travel intelligently and attain greater success.</p>
          </div>
        </div>

        <div className="about-section">
          <img src="./focus.png" alt="focus" />
          <h3 className="subsection-header">Our Focus</h3>
          <div className="subsection-content">
            <p>We are a dedicated team of seasoned travel experts located in Bhubaneswar, Odisha, committed to crafting enduring travel memories for our clients.</p>
          </div>
        </div>

        <div className="about-section">
          <img src="./goal.png" alt="goal" />
          <h3 className="subsection-header">Our Goal</h3>
          <div className="subsection-content">
            <p>Travel takes us out of our comfort zones and inspires us to see, take and explore new things to include within our bucket list of entertainment.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
