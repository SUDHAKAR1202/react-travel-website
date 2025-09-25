
import React, { useState } from "react";
import { useParams } from "react-router-dom";
import './PackageDetails.css';

const packageDetailsData = {
  1: {
    title: "BHUBANESWAR PURI KONARK",
    duration: "5 Days 4 Nights",
    plans: [
      "Day 1: Arrival In Bhubaneswar - Welcome to Bhubaneswar, the temple city of India. Our representative will meet you at the airport or railway station. Check-in to your Puri hotel and unwind. Visit the Jagannath Temple in the evening. Overnight stay in Puri.",
      "Day 2: Puri to Chilika Lake (Approx. 100 km) - Enjoy an early breakfast and head to Chilika Lake, Asia's largest coastal lagoon. Take a boat ride to explore the picturesque lake and its abundant birdlife. Visit the charming fishing villages on the lake's islands. Return to Puri for the night. Overnight stay in Puri.",
      "Day 3: Puri, Bhubaneswar Enroute Sightseeing - After breakfast, proceed to Puri, a serene coastal town. Enroute, visit Chandrabhaga Beach, Konark Sun Temple. Dhauli Giri (the Peace Pagoda) and the ancient village of Pipli. Check-in to your hotel in Bhubaneswar. Overnight stay in Puri.",
      "Day 4: Bhubaneswar Sightseeing - After breakfast, embark on a day trip to Bhubaneswar. Explore Nandankanan Zoological Park, visit all temples. Visit Khandagiri, Udayagiri, Tribal Museum. Return to hotel in the evening. Overnight stay in Bhubaneswar.",
      "Day 5: Departure from Bhubaneswar - After breakfast, check out from your hotel in Bhubaneswar. Depending on your departure time, you may have some free time for shopping or additional sightseeing. Our representative will drop you off at the airport or railway station for your onward journey.",
    ],
    includes: [
      "Accommodation in comfortable hotels.",
      "Daily breakfast at the hotel.",
      "All transfers and sightseeing by a private air-conditioned vehicle.",
      "Professional English-speaking guide services.",
      "Entrance fees to monuments and attractions.",
      "Boat ride on Chilika Lake.",
      "All applicable taxes.",
    ],
    img: "/puri temple.jpg",
  },
  2: {
    title: "GOLDEN TRIANGLE ODISHA",
    duration: "3 Days 2 Nights",
    plans: [
      "Day 1: Arrival in Bhubaneswar - Arrive at Bhubaneswar airport or railway station. Our representative will greet you and assist with transfer to your hotel. Check-in, relax, and explore the local market. Overnight stay in Bhubaneswar.",
      "Day 2: Bhubaneswar to Puri via Konark - After breakfast, depart for Puri. Enroute, visit the UNESCO World Heritage Site, Konark Sun Temple. Arrive in Puri, check into your hotel, and visit the Jagannath Temple. Enjoy the beach in the evening. Overnight stay in Puri.",
      "Day 3: Puri to Bhubaneswar & Departure - Morning at leisure or optional visit to Chilika Lake (additional cost). After lunch, return to Bhubaneswar. Check out and depart with transfer to the airport or railway station.",
    ],
    includes: [
      "Accommodation in 3-star hotels with breakfast.",
      "All inter-city transfers and sightseeing in an AC vehicle.",
      "Entry fees to Konark Sun Temple and Jagannath Temple.",
      "Services of a local guide in Bhubaneswar and Puri.",
      "Complimentary bottled water during transfers.",
      "All applicable taxes and service charges.",
    ],
    img: "/golden-triangle tour.jpg",
  },
  3: {
  title: "DIAMOND TRIANGLE & BUDDHIST HILLS TOUR",
  duration: "6 Days 5 Nights",
  plans: [
    "Day 1: Arrival in Bhubaneswar - Arrive at Bhubaneswar airport or railway station. Our representative will greet you and assist with transfer to your hotel. Check-in, relax, and you are free to plan your shopping or visit nearby attractions. Overnight stay in Bhubaneswar.",
    "Day 2: Visiting Bhubaneswar - After breakfast, embark on a scenic drive. Visit century-old temples, discover the city’s rich cultural heritage in museums, and explore Khandagiri and Udaigiri Jain caves. Overnight stay in Bhubaneswar.",
    "Day 3: In and Around Bhubaneswar - After breakfast, embark on a scenic drive to Dhaul Peace Pagoda. Visit Pipili applique works, the UNESCO World Heritage Site Konark Sun Temple, and the world-famous Jagannath Temple in Puri. Return and overnight stay in Bhubaneswar.",
    "Day 4: Bhubaneswar - Diamond Triangle - Depart for Ratnagiri, Udayagiri, and Lalitgiri (approx. 80 km), known as the 'Diamond Triangle' of Buddhist heritage. Explore ancient Buddhist monasteries, stupas, and archaeological marvels dating back to the 1st century BC. Return to Bhubaneswar for a relaxing evening. Overnight stay in Bhubaneswar.",
    "Day 5: Visit Buddhist Hills - After breakfast, travel to Kayam hill. Explore Buddhist caves and recent excavations with ruins of monasteries, stupas, and many Mahayanic sculptures, including the five Dhyani Buddhas. Immerse yourself in the tranquility of the region. Return to Bhubaneswar for the night. Overnight stay in Bhubaneswar.",
    "Day 6: Departure from Bhubaneswar - After breakfast, check out from your hotel. Depending on your departure time, you may have some free time for shopping or additional sightseeing. Our representative will drop you off at the airport or railway station for your onward journey."
  ],
  includes: [
    "Comfortable accommodation in well-appointed hotels.",
    "Daily breakfast at the hotel.",
    "All transfers and sightseeing by a private air-conditioned vehicle.",
    "Professional English-speaking guide services.",
    "Entrance fees to monuments and attractions.",
    "All applicable taxes."
  ],
  img: "/diamond triangle tour.jpg"
},
4:  {
  "title": "CHILIKA LAKE TOUR",
  "duration": "6 Days 5 Nights",
  "plans": [
    "Day 1: Arrival in Bhubaneswar and Exploration - Arrive in Bhubaneswar and check into hotel. Visit Tribal Museum, Lingaraj Temple, Udayagiri and Khandagiri caves. Evening visit to Nandankanan Zoological Park.",
    "Day 2: Bhubaneswar to Puri and Chilika - Morning visit to Mukteswar Temple. Drive to Puri via Dhauli (Buddhist Stupa) and Pipili applique village. Visit Jagannath Temple and Golden Beach. Afternoon boat cruise on Chilika Lake to spot dolphins and visit Satpada.",
    "Day 3: Konark and return to Bhubaneswar - Drive to Konark to visit Sun Temple (UNESCO site). Explore Ramchandi Temple and Chandrabhaga Beach. Return to Bhubaneswar with possible stops at Alarnath Temple or local Puri attractions.",
    "Day 4: Departure - Visit Odisha State Museum or other Bhubaneswar sites depending on flight schedule. Transfer to airport for departure."
  ],
  "includes": [
    "Comfortable accommodation in well-appointed hotels",
    "Daily breakfast at the hotel",
    "All transfers and sightseeing by private air-conditioned vehicle",
    "Professional English-speaking guide services",
    "Entrance fees to monuments and attractions",
    "Boat cruise on Chilika Lake",
    "All applicable taxes and service charges"
  ],
  "img": "/chilika-destination.jpg"
},
5 : {
  title: "ODISHA WILDLIFE TOUR",
  duration: "9 Days 8 Nights",
  plans: [
    "Day 1: Arrival in Balasore - Welcome to Balasore railway station. Our representative will greet you and escort you to Ramtirtha Forest Lodge. Enjoy nature walk and study at Herbal Nursery. Visit Crocodile Breeding Farm (subject to arrival time). Overnight stay in Balasore.",
    "Day 2: Similipal National Park - After breakfast, drive to Barehipani and Joranda waterfalls. Go for jungle ride. Proceed to either Surguria Forest Lodge or return to Ramtirtha Forest Lodge. Dinner and overnight stay in Forest Lodge (Ramtirtha/Surguria).",
    "Day 3: Similipal Park - Panchalingeshwar - Kuldiha - After breakfast, drive to Panchalingeshwar in the Nilagiri Hills. Check in at Panthasala Lodge. Visit Kuldiha Wildlife Sanctuary to see tigers, gaur, sambar, reptiles and birds. Dinner and overnight stay at Panthasala.",
    "Day 4: Bhadrak - Chandbali - Dangamal - After breakfast, proceed to Chandbali via Bhadrak by jeep. Take motorboat cruise to Dangamal Island. Check in at forest rest house. Dinner and overnight stay at Dangamal Island.",
    "Day 5: Dangamal - Bhitarkanika Sanctuary - After breakfast, proceed to Bird Island and observe thousands of migratory birds from the watch tower. Go on cruise ride to Bhitarkanika island. Dinner and overnight stay at lodge.",
    "Day 6: Bhitarkanika Sanctuary - Ekkakula Island - Garhimata - After breakfast, take 4-hour motorboat journey to Ekkakula. Enjoy breathtaking sunset views in Bay of Bengal island. Look for wild boars, hyenas, jackals and dolphins. Visit Olive Ridley Turtle nesting site at Garhimata beach. Return to Bhubaneswar for dinner and overnight stay at hotel.",
    "Day 7: Bhubaneswar - Nandankanan - After breakfast, drive to Chandaka forest and Nandankanan zoo. Enjoy White Tiger Safari, Lion Safari, and Botanical Garden. Lunch at Nandankanan. Return to Bhubaneswar for dinner and overnight stay at hotel.",
    "Day 8: Bhubaneswar - Chilika Lake - After breakfast, drive to Chilika Lake. Check in at Lodge in Barkul. Go on motor launch cruise ride to the islands. Return to Barkul Lodge for dinner and overnight stay.",
    "Day 9: Chilika Lake - Bhubaneswar - After breakfast, checkout for Bhubaneswar. Visit Nirmala Jhar temple, Narayani temple and Banpur enroute. Return to Bhubaneswar/onward destination."
  ],
  includes: [
    "Comfortable accommodation in well-appointed hotels and forest lodges.",
    "Daily breakfast at the hotel/lodge.",
    "All transfers and sightseeing by private air-conditioned vehicle.",
    "Professional English-speaking guide services.",
    "Entrance fees to monuments and attractions.",
    "Boat rides in Bhitarkanika and Chilika Lake.",
    "Jungle safari experiences.",
    "All applicable taxes."
  ],
  img: "/wildlife.jpeg"
},

6: {
  "title": "ODISHA TRIBAL TOUR",
  "duration": "7 Days 6 Nights",
  "plans": [
    "Day 1: Arrival in Bhubaneswar - Welcome to Bhubaneswar, the capital of Odisha. Our representative will greet you at the airport or railway station. Check-in to your hotel and refresh. Visit the Tribal Research Centre and Museum to learn about Odisha tribes and their crafts. In the evening, board overnight train for Rayagada.",
    "Day 2: Visit Rayagada - Check-in to your hotel at Rayagada. After breakfast, visit Gumupur region to see Saura tribes. Explore Saura tribal housing and their famous wall paintings. Return to hotel in the afternoon.",
    "Day 3: In and Around Rayagada - After breakfast, visit the weekly market of Desia Kondh tribes. Hike to different villages in the afternoon. Return to Rayagada hotel for overnight stay.",
    "Day 4: Bantalbiri Village - After breakfast, visit the weekly market of Dungurai tribes. Observe them selling horticultural products and buying weekly needs like dry fish or clothes. Drive to Bantalbiri near Koraput and stay at Deela rural tourism camp. Overnight stay with warm welcome from villagers.",
    "Day 5: Onukadelli - After breakfast, visit the fascinating Bonda tribal market at Onukadelli. Meet Gadaba, Paraja, Dedehi and Mali tribes who come to buy weekly needs or share palm tree drinks. Have lunch by spectacular waterfall and return to Desia camp to learn about tribal crafts. Rest and relax at camp.",
    "Day 6: Village Hike - After breakfast, hike for half day to visit nearby Gadaba, Paraja, and Mali villages. Return for lunch and rest at camp. In evening, witness Dhemsa dance by host community and join dancing to local drum and flute tunes. Enjoy night with villagers.",
    "Day 7: Train Journey - Koraput to Bhubaneswar - After breakfast, depart for Cupteswar region. Hike by riverside to visit Dhuruba tribes. In afternoon visit weekly market at Baligson. Our representative will drop you at Koraput station to board train for Bhubaneswar or Puri."
  ],
  "includes": [
    "Comfortable accommodation in hotels and nature camps.",
    "Daily breakfast at the hotel/camp.",
    "All transfers and sightseeing by private air-conditioned vehicle.",
    "Professional English-speaking guide services.",
    "Entrance fees to monuments and attractions.",
    "Interaction with tribal communities.",
    "All applicable taxes."
  ],
  "img": "/tribal-tour-odisha.jpg"
},
7: {

  "title": "ODISHA HONEYMOON TOUR",
  "duration": "3 Days 2 Nights",
  "plans": [
    "Day 1: Arrival in Bhubaneswar - Welcome to Bhubaneswar, a serene coastal paradise. Our representative will greet you at the railway station or airport. Start your journey towards Puri. Check-in to your romantic beachfront hotel and enjoy the warm welcome. Enjoy a leisurely walk along the pristine Puri Beach. Savor a special candlelit dinner to kickstart your honeymoon. Overnight stay in Puri.",
    "Day 2: Explore Puri-Konark - After a delicious breakfast, visit Shri Jagannath Temple for blessings. Proceed to Konark Temple tour. Konark is famous for marvelous architecture - The Sun Temple is a UNESCO heritage site built by King Narasimha of Ganga dynasty in the 13th century. Return to your hotel for a relaxing evening. Overnight stay in Puri.",
    "Day 3: Puri-Chilika - After breakfast, proceed to Chilika Lake - the largest brackish water body in Asia & home to numerous birds & sea life. Visit islands by boat for bird watching. Visit Kalijai Temple located at Kalijai Island. Return to the hotel with rest of the time at leisure. Overnight stay in Puri.",
    "Day 4: Departure from Puri - After breakfast, check out from your hotel. Depending on your departure time, you may have some free time for shopping or additional sightseeing. Our representative will drop you off at the railway station or airport, concluding your dreamy honeymoon in Puri."
  ],
  "includes": [
    "Romantic accommodation in a beachfront hotel.",
    "Daily breakfast at the hotel.",
    "Candlelit dinner for a romantic evening.",
    "All transfers and sightseeing by private air-conditioned vehicle.",
    "Professional English-speaking guide services.",
    "Entrance fees to monuments and attractions.",
    "All applicable taxes."
  ],
  "img": "/puri-honeymoon-tour.jpg"
},
8: {
  "title": "PURI RATH YATRA SPECIAL",
  "duration": "4 Days 3 Nights",
  "plans": [
    "Day 1: Arrival in Bhubaneswar - Welcome to Bhubaneswar. Our representative will greet you at the airport or railway station. Transfer to Puri. Check-in to your hotel. Evening visit to the Puri Beach to experience the festive atmosphere. Overnight stay in Puri.",
    "Day 2: Rath Yatra Festival - Early morning witness the ceremonial bathing of the deities (Snana Purnima). Experience the grand Rath Yatra procession as Lord Jagannath, Balabhadra and Subhadra are brought out of the temple and placed on the magnificent chariots. Join millions of devotees in pulling the sacred chariots from Singhadwara to Gundicha Temple. Overnight stay in Puri.",
    "Day 3: Gundicha Temple Visit & Puri Exploration - Visit Gundicha Temple where the deities stay for 7 days. Explore local markets and witness the cultural programs and bhajan sessions. Optional visit to nearby temples and spiritual centers. Evening at leisure to experience the spiritual ambiance. Overnight stay in Puri.",
    "Day 4: Departure from Puri - After breakfast, check out from your hotel. Depending on your departure time, you may visit local handicraft markets for souvenirs. Our representative will drop you off at the railway station or airport for your onward journey."
  ],
  "includes": [
    "Special accommodation in Puri during festival time",
    "Daily breakfast at the hotel",
    "All transfers and sightseeing by private vehicle",
    "Assistance for Rath Yatra viewing arrangements",
    "Expert guide services familiar with festival traditions",
    "Mineral water during excursions",
    "All applicable taxes and service charges"
  ],
  "img": "/puri-rath-yatra!.jpg"
},
9:{

  "title": "EAST INDIA GOLDEN TRIANGLE TOUR",
  "duration": "7 Days 6 Nights",
  "plans": [
    "Day 1: Arrival in Kolkata - Welcome to Kolkata, the cultural capital of India. Our representative will greet you at the airport or railway station. Transfer to your hotel. Evening visit to Victoria Memorial and enjoy a stroll at Park Street. Overnight stay in Kolkata.",
    "Day 2: Kolkata Sightseeing - After breakfast, visit Dakshineswar Kali Temple, Belur Math, and Howrah Bridge. Explore Indian Museum and St. Paul's Cathedral. Enjoy traditional Bengali cuisine for lunch. Evening free for shopping at New Market. Overnight stay in Kolkata.",
    "Day 3: Kolkata to Puri - Morning drive to Puri (approx 6 hours). Check-in to your beachfront hotel. Visit Jagannath Temple in the evening. Enjoy sunset at Puri Beach. Overnight stay in Puri.",
    "Day 4: Puri to Konark & Bhubaneswar - After breakfast, visit Konark Sun Temple (UNESCO World Heritage Site). Explore Chandrabhaga Beach. Drive to Bhubaneswar. Enroute visit Dhauli Shanti Stupa and Pipili applique village. Check-in to Bhubaneswar hotel. Overnight stay in Bhubaneswar.",
    "Day 5: Bhubaneswar Temple Tour - Full day temple tour including Lingaraj Temple, Mukteshwar Temple, and Rajarani Temple. Visit Khandagiri and Udayagiri Jain caves. Evening explore local markets for handicrafts. Overnight stay in Bhubaneswar.",
    "Day 6: Bhubaneswar to Kolkata - Morning drive back to Kolkata. Check-in to your hotel. Evening free for last-minute shopping or optional cultural show. Farewell dinner with Bengali cuisine. Overnight stay in Kolkata.",
    "Day 7: Departure from Kolkata - After breakfast, check out from your hotel. Transfer to Kolkata airport or railway station for your onward journey with wonderful memories."
  ],
  "includes": [
    "Accommodation in 3-star hotels",
    "Daily breakfast at all hotels",
    "All transfers and sightseeing by private AC vehicle",
    "Inter-city travel between Kolkata-Puri-Bhubaneswar",
    "Professional English-speaking guide services",
    "Entrance fees to all monuments and attractions",
    "Mineral water during journeys",
    "All applicable taxes and service charges"
  ],
  "img": "/east-india-golden-triangle-tour.jpg"
}
 
};

const PackageDetails = () => {
  const { id } = useParams();
  const packageData = packageDetailsData[id] || packageDetailsData[1];

    const [expanded, setExpanded] = useState(null);

  if (!packageData) {
    return <div>Package not found</div>;
  }



  const handleToggle = (index) => {
    setExpanded(expanded === index ? null : index);
  };

  return (
    <div className="package-details">
      <img src={packageData.img} alt={packageData.title} className="header-image w-full h-80 object-cover" />
      <div className="content-container">
        <h1 className="package-title">{packageData.title}</h1>
        <p className="duration"><i className="bi bi-clock-fill"></i> {packageData.duration}</p>
        <h2 className="section-title">Tour Plans</h2>
        <div className="tour-plan">
          {packageData.plans.map((plan, index) => {
            const [dayHeader] = plan.split(" - ");
            const details = plan.split(" - ").slice(1).join(" - ");
            return (
              <div key={index} className="day-plan">
                <div className="day-header" onClick={() => handleToggle(index)}>
                  <span>{dayHeader}</span>
                  <span className="expand-icon">{expanded === index ? "▼" : "▲"}</span>
                </div>
                <div className={`plan-details ${expanded === index ? "open" : ""}`}>
                  <p>{details}</p>
                </div>
              </div>
            );
          })}
        </div>
        <h2 className="section-title">Package Includes</h2>
        <div className="day-plan">
          <ul className="includes-list">
            {packageData.includes.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </div>
        <div className="help-section">
          <div className="help-text">
            <h3>Get Help</h3>
            <p>Need Help To Book? If you have any assistance, please feel free to contact us</p>
            <button className="book-now">Book Now</button>
          </div>
          <div className="contact-info">
            <p>Call Us</p>
            <p>+91 9437622269</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PackageDetails;