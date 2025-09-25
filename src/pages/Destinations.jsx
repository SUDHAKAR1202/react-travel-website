import React from "react";
import styles from "./Destinations.module.css";

const destinations = [
  { name: "Puri", image: "puri.jpg" },
  { name: "Konark", image: "konark.jpg" },
  { name: "Chilika", image: "chilika.jpg" },
  { name: "Bhubaneswar", image: "Bhubaneshwar.jpg" },
  { name: "Bhitarkanika", image: "Bhitarkanika.jpeg" },
  { name: "Gopalpur", image: "Gopalpur.jpeg" },
  { name: "Daringbadi", image: "Daringbadi.jpg" },
  { name: "Koraput", image: "Koraput.jpg" },
];

export default function Destinations() {
  return (
    <div className="px-8 py-10">
      <h2 className="text-3xl font-bold mb-6 text-center">Destinations</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {destinations.map((place, index) => (
          <div key={index} className={`${styles.card} group`}>
            <img
              src={place.image}
              alt={place.name}
              className="w-full h-60 object-cover"
            />

         
            <div className={styles.rayEffect}></div>

          
            <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/70 to-transparent p-3">
              <h3 className="text-white font-semibold text-lg">{place.name}</h3>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
