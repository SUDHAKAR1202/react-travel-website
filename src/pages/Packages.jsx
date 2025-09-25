import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

const packagesData = [
  {
    id: 1,
    title: "BHUBANESWAR PURI KONARK",
    duration: "5 Days 4 Nights",
    rating: "4.8",
    reviews: "3210 Reviews",
    img: "puri-destination.jpg",
  },
  {
    id: 2,
    title: "GOLDEN TRIANGLE ODISHA",
    duration: "3 Days 2 Nights",
    rating: "4.8",
    reviews: "3210 Reviews",
    img: "konark-destination.jpg",
  },
  {
    id: 3,
    title: "DIAMOND TRIANGLE OF ODISHA",
    duration: "6 Days 5 Nights",
    rating: "4.8",
    reviews: "3210 Reviews",
    img: "Dimond-Tringle-odisha.jpg",
  },
  {
    id: 4,
    title: "CHILIKA WITH GOLDEN TRIANGLE",
    duration: "6 Days 5 Nights",
    rating: "4.8",
    reviews: "3210 Reviews",
    img: "chilika-destination.jpg",
  },
  {
    id: 5,
    title: "ODISHA WILDLIFE TOUR",
    duration: "9 Days 8 Nights",
    rating: "4.8",
    reviews: "3210 Reviews",
    img: "Odisha-Wildlife.jpg",
  },
  {
    id: 6,
    title: "ODISHA TRIBAL TOURS",
    duration: "7 Days 6 Nights",
    rating: "4.8",
    reviews: "3210 Reviews",
    img: "tribal-tour-odisha.jpg",
  },
  {
    id: 7,
    title: "PURI HONEYMOON TOUR",
    duration: "3 Days 2 Nights",
    rating: "4.8",
    reviews: "3210 Reviews",
    img: "puri-honeymoon-tour.jpg",
  },
  {
    id: 8,
    title: "PURI RATH YATRA PACKAGE",
    duration: "4 Days 3 Nights",
    rating: "4.8",
    reviews: "3210 Reviews",
    img: "puri-rath-yatra.jpg",
  },
  {
    id: 9,
    title: "EAST INDIA GOLDEN TRIANGLE TOUR",
    duration: "9 Days 8 Nights",
    rating: "4.8",
    reviews: "3210 Reviews",
    img: "east-india-golden-triangle-tour.jpg",
  },
  {
    id: 10,
    title: "FAMILY TOUR IN ODISHA",
    duration: "10 Days 9 Nights",
    rating: "4.8",
    reviews: "3210 Reviews",
    img: "family-tour-odisha.jpg",
  },
  {
    id: 11,
    title: "NATURE TOUR IN ODISHA",
    duration: "11 Days 10 Nights",
    rating: "4.8",
    reviews: "3210 Reviews",
    img: "nature-tour-odisha.jpg",
  },
  {
    id: 12,
    title: "PILGRIMAGE TOUR IN ODISHA",
    duration: "6 Days 5 Nights",
    rating: "4.8",
    reviews: "3210 Reviews",
    img: "PILGRIMAGE-TOUR-IN-ODISHA.jpg",
  },
  ,


];

const Packages = () => {

  const navigate = useNavigate();

  const handleBookNow = (id) => {
    if ([10, 11, 12].includes(id)) {
      navigate("/contact");
    } else {
      navigate(`/package-details/${id}`);
    }

  }
  return (
    <div className="container my-5">
      <h2 className="fw-bold mb-4">Popular Packages In Odisha</h2>
      <div className="row g-4">
        {packagesData.map((pkg) => (
          <div className="col-md-4" key={pkg.id}>
            <motion.div className="card shadow-sm border-0 rounded-4 h-100"
              whileHover={{
                scale: 1.05,
                backgroundColor: "#FFF3E0",
                transition: { duration: 0.3 },
              }}
            >
              <img
                src={pkg.img}
                className="card-img-top rounded-top-4"
                alt={pkg.title}
              />
              <div className="card-body d-flex flex-column">
                <h5 className="card-title fw-bold">{pkg.title}</h5>
                <p className="text-muted mb-1">
                  <i className="bi bi-clock-fill text-danger"></i> {pkg.duration}
                </p>
                <p className="mb-2">
                  <i className="bi bi-star-fill text-warning"></i>{" "}
                  <strong>{pkg.rating}</strong>{" "}
                  <span className="text-muted">{pkg.reviews}</span>
                </p>
                <button
                  className="btn btn-danger fw-bold mt-auto"
                  onClick={() => handleBookNow(pkg.id)}
                >
                  Book Now
                </button>
              </div>
            </motion.div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Packages;
