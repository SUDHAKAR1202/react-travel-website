import React from 'react';
import './Services.css';
import { FaClock, FaUserTie, FaPlane, FaCar, FaHeart, FaBus, FaTaxi, FaSmile, FaCarSide, FaCalendarAlt } from 'react-icons/fa';

const Services = () => {
  return (
    <div className="services-container">

      <section className="welcome-banner w-full h-full">
        <div className="city-banner w-full h-full overflow-hidden">
          <img src="./buscar.jpg" alt="buscar" className='w-full h-auto object-cover block max-w-none' />
        </div>
      </section><br />


      <section className="taxi-services">
        <h2>Welcome to Odisha Taxi Services</h2>
        <p>
          Odisha Taxi is the last few eco-friendly Taxi services in Bhakusharan. We are provided SAYGAS Cab
          backing all India hand bottoms. Corporate trust, Escort of Pure gallet service, skipped on the service & all
          Odisha tour service. Odisha Taxi provides best Tax services 24"7 online at affordable Price.
        </p>

        <div className="vehicle-grid flex justify-between gap-0">
          <div className="vehicle-column flex flex-col gap-2">
            <div className="vehicle-item  transform transition duration-300 hover:scale-105 hover:shadow-xl p-2 bg-white rounded-lg text-center">
              <img src="./tempo.jpg" alt="tempo" className="w-full h-auto rounded-md" />
              Luxury Tempo Traveller
            </div>
            <div className="vehicle-item transform transition duration-300 hover:scale-105 hover:shadow-xl p-2 bg-white rounded-lg text-center">
              <img src="./bus.jpg" alt="bus" className="w-full h-auto rounded-md" />
              Luxury 21 Seater Bus Hire
            </div>
            <div className="vehicle-item transform transition duration-300 hover:scale-105 hover:shadow-xl p-2 bg-white rounded-lg text-center">
              <img src="./bigbus.png" alt="bigbus" className="w-full h-auto rounded-md" />
              Luxury 36 Seater Bus Hire
            </div>
          </div>

          <div className="vehicle-column flex flex-col gap-8">
            <div className="vehicle-item transform transition duration-300 hover:scale-105 hover:shadow-xl p-2 bg-white rounded-lg text-center">
              <img src="./largebus!.jpg" alt="largebus" className="w-full h-auto rounded-md" />
              Luxury 45 Seater Bus Hire
            </div>
            <div className="vehicle-item transform transition duration-300 hover:scale-105 hover:shadow-xl p-2 bg-white rounded-lg text-center">
              <img src="./sedan.jpg" alt="sedan" className="w-full h-auto rounded-md" />
              Sedan Car Hire
            </div>
            <div className="vehicle-item transform transition duration-300 hover:scale-105 hover:shadow-xl p-2 bg-white rounded-lg text-center">
              <img src="./ertiga.jpg" alt="ertiga" className="w-full h-auto rounded-md" />
              Ertiga Car Hire
            </div>
          </div>

          <div className="vehicle-column flex flex-col gap-2">
            <div className="vehicle-item transform transition duration-300 hover:scale-105 hover:shadow-xl p-2 bg-white rounded-lg text-center">
              <img src="./innova.jpg" alt="innova" className="w-full h-auto rounded-md" />
              Innova/Crysta Hire
            </div>
            <div className="vehicle-item transform transition duration-300 hover:scale-105 hover:shadow-xl p-2 bg-white rounded-lg text-center">
              <img src="./weddingcar.jpg" alt="wedding" className="w-full h-auto rounded-md" />
              Luxurious Marriage Car Hire
            </div>
            <div className="vehicle-item transform transition duration-300 hover:scale-105 hover:shadow-xl p-2 bg-white rounded-lg text-center">
              <img src="./suv.jpg" alt="suv" className="w-full h-auto rounded-md" />
              Luxurious SUV Car Hire
            </div>
          </div>
        </div>

      </section>


      <section className="transport-tariff">
        <h2>Car & Coach Transport Tariff</h2>
        <table>
          <thead>
            <tr>
              <th>SLE</th>
              <th>VISIBLE TYPE</th>
              <th>GRIES/DRUGS</th>
              <th>ESTRA/VIR</th>
              <th>ESTRA/VIM</th>
              <th>BOOK NOW</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>1</td>
              <td>Dish/Dustery/syndial Xenet</td>
              <td>Rs. 2000</td>
              <td>Rs. 150</td>
              <td>Rs. 15</td>
              <td><button className="book-btn">BOOK NOW</button></td>
            </tr>
            <tr>
              <td>2</td>
              <td>Mund CMZ / Honda City</td>
              <td>Rs. 3000</td>
              <td>Rs. 250</td>
              <td>Rs. 30</td>
              <td><button className="book-btn">BOOK NOW</button></td>
            </tr>
            <tr>
              <td>3</td>
              <td>Eriiga</td>
              <td>Rs. 3000</td>
              <td>Rs. 250</td>
              <td>Rs. 20</td>
              <td><button className="book-btn">BOOK NOW</button></td>
            </tr>
            <tr>
              <td>4</td>
              <td>Sinova</td>
              <td>Rs. 3200</td>
              <td>Rs. 210</td>
              <td>Rs. 21</td>
              <td><button className="book-btn">BOOK NOW</button></td>
            </tr>
            <tr>
              <td>5</td>
              <td>Cypita</td>
              <td>Rs. 3700</td>
              <td>Rs. 300</td>
              <td>Rs. 24</td>
              <td><button className="book-btn">BOOK NOW</button></td>
            </tr>
          </tbody>
        </table>

        <div className="notes">
          <p>- Driven by BALKs Rs.500 for 58 + 1 to 5</p>
          <p>- Next layer allowance (Driver) be AAM-Rs.500 for 58 + 1 to 5</p>
          <p>- Outstation Night visit allowance Rs.500 for 58 + 1 to 5</p>
        </div>
      </section>

      <section
        className="relative text-white overflow-hidden w-full min-h-screen"
        aria-labelledby="about-heading"
      >

        <div
          className="absolute inset-0 w-full h-full bg-cover bg-center z-0"
          style={{ backgroundImage: "url('/darktheme.jpg')" }}
          aria-hidden="true"
        />


        <div className="absolute inset-0 bg-black/60 z-10" />


        <div className="relative px-6 py-20 lg:py-28 z-20">
          <h2
            id="about-heading"
            className="text-center text-3xl md:text-4xl font-extrabold mb-4 text-white"
          >
            Who We Are
          </h2>
          <p className="max-w-3xl mx-auto text-center text-gray-300 mb-12">
            Offers the best car rental in Odisha. Save your money on rental cars by
            searching for car rental offers through DRC Service India. We have a
            team of well-trained and experienced drivers who are reliable and
            provide effective and efficient services.
          </p>

          <div className="grid gap-10 md:grid-cols-2 items-start">

            <div className="about-left">
              <h3 className="text-3xl md:text-4xl font-bold leading-tight mb-6 text-white max-w-lg">
                The Most Awarded Car Rental Company in Bhubaneswar, Odisha
              </h3>

              <p className="text-gray-300 mb-4 max-w-lg">
                Odisha Taxi is the first eco-friendly taxi service in Bhubaneswar. We
                provide a comfortable travelling experience — book our taxi service
                and travel from your doorstep to your destination while saving time
                and energy.
              </p>

              <p className="text-gray-300 max-w-lg">
                Book online easily for airport transfers, railway station pickups and
                intercity travel. We cover Bhubaneswar, Puri, Konark, Daligiri and
                many more popular destinations.
              </p>
            </div>

            <div className="about-right grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="feature-card bg-black/75 backdrop-blur-sm border border-white/5 p-6 rounded-lg shadow-xl hover:bg-white hover:text-black transition">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-emerald-600/10 flex items-center justify-center">
                    <FaClock className="text-emerald-400 text-lg" aria-hidden="true" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">24/7 Customer Support</h4>
                    <p className="text-gray-300 text-sm hover:text-black">
                      Our team will be happy to help you before and during your
                      journey.
                    </p>
                  </div>
                </div>
              </div>

              <div className="feature-card bg-black/75 backdrop-blur-sm border border-white/5 p-6 rounded-lg shadow-xl hover:bg-white hover:text-black transition">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-emerald-600/10 flex items-center justify-center">
                    <FaUserTie className="text-emerald-400 text-lg" aria-hidden="true" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Experienced Drivers</h4>
                    <p className="text-gray-300 text-sm hover:text-black">
                      A team of highly trained and motivated drivers; most are fluent
                      in English.
                    </p>
                  </div>
                </div>
              </div>

              <div className="feature-card bg-black/75 backdrop-blur-sm border border-white/5 p-6 rounded-lg shadow-xl hover:bg-white hover:text-black transition">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-emerald-600/10 flex items-center justify-center">
                    <FaPlane className="text-emerald-400 text-lg" aria-hidden="true" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Airport Pick Up & Drop</h4>
                    <p className="text-gray-300 text-sm hover:text-black">
                      We do whatever it takes to make your airport transfers smooth
                      and stress-free.
                    </p>
                  </div>
                </div>
              </div>

              <div className="feature-card bg-black/75 backdrop-blur-sm border border-white/5 p-6 rounded-lg shadow-xl hover:bg-white hover:text-black transition">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-emerald-600/10 flex items-center justify-center">
                    <FaCar className="text-emerald-400 text-lg" aria-hidden="true" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Best Fleet Vehicles</h4>
                    <p className="text-gray-300 text-sm hover:text-black">
                      A wide range of vehicles suitable for many travel styles and
                      group sizes.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>



      <section className="tour-packages">
        <h2>Odisha Tour Packages</h2>

        <div className="package-grid">
          <div className="package-item">
            <img src="./puri-rath-yatra!.jpg" alt="Puri Rath Yatra Tour Package" /><br />
            <h3>Puri Rath Yatra Tour Package</h3>
            <p>02 Nights / 03 Days</p>
            <div className="package-buttons">
              <button className="view-btn">VIEW DETAILS</button>
              <button className="book-btn">BOOK NOW</button>
            </div>
          </div>

          <div className="package-item">
            <img src="./puri-beach.jpg" alt="Puri Beach" /><br />
            <h3>Puri Tour Packages</h3>
            <p>03 Nights / 03 Days</p>
            <div className="package-buttons">
              <button className="view-btn">VIEW DETAILS</button>
              <button className="book-btn">BOOK NOW</button>
            </div>
          </div>

          <div className="package-item">
            <img src="./odisha-buddhist-tour.jpg" alt="Buddhist tour" /><br />
            <h3>Best Of Odisha Buddhist Tours</h3>
            <p>03 Nights / 06 Days</p>
            <div className="package-buttons">
              <button className="view-btn">VIEW DETAILS</button>
              <button className="book-btn">BOOK NOW</button>
            </div>
          </div>
        </div>
      </section>


      <section className="relative w-full text-white py-16">

        <div className="absolute inset-0 w-full h-full bg-black bg-opacity-60 bg-cover bg-center z-0"
          style={{ backgroundImage: "url('/driving.jpg')" }}
          aria-hidden="true">

        </div>
         <div className="absolute inset-0 bg-black/60"></div>
 

        <div className="relative z-10 container mx-auto px-6 lg:px-12">

          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white">
              Great Offers for our Returning Customers
            </h2>
            <p className="mt-4 max-w-3xl mx-auto">
              We provide you with the best car rental services that could be hired
              at a cost-effective price. We offer rental services from luxury cars
              to bus rental services that will perfectly go with all the traveling
              needs.
            </p>
          </div>


          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">

            <div className="grid grid-cols-2 gap-8">
              <div className="text-center">
                <FaHeart className="mx-auto text-3xl mb-2 text-red-500" />
                <h3 className="font-semibold text-white">Wedding Car Rental</h3>
                <p className="text-sm">Best Wedding Car Rental in Odisha</p>
              </div>
              <div className="text-center">
                <FaCar className="mx-auto text-3xl mb-2 text-blue-400" />
                <h3 className="font-semibold text-white">Corporate Car Rental</h3>
                <p className="text-sm">Best Corporate Car Rental in Odisha</p>
              </div>
              <div className="text-center">
                <FaTaxi className="mx-auto text-3xl mb-2 text-yellow-400" />
                <h3 className="font-semibold text-white">Event Transportation</h3>
                <p className="text-sm">Best Event Transportation in Odisha</p>
              </div>
              <div className="text-center">
                <FaBus className="mx-auto text-3xl mb-2 text-green-400" />
                <h3 className="font-semibold text-white">Car/Coach Rental Service</h3>
                <p className="text-sm">
                  AC Car/Coach Rental Service in Odisha
                </p>
              </div>
            </div>


            <div className="bg-white text-black rounded-lg shadow-lg p-6">
              <h3 className="text-xl font-semibold text-green-700 mb-4">
                Why Choose Car Rental Odisha ?
              </h3>
              <ul className="list-disc pl-5 space-y-2 text-md">
                <li>
                  Our drivers are Speaking English, & well trained, safe,
                  professional.
                </li>
                <li>
                  We provide you a 100% freedom to choose your travel in the way
                  you want.
                </li>
                <li>We don’t use old car or coaches.</li>
                <li>24x7 Customer Support.</li>
                <li>
                  Our driver doubles as your friend, philosopher.
                </li>
                <li>
                  Lowest car rental fares along with special discounts.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      
      <section className="testimonials">

        <div className="stats-section">
          <h3>Find Your Car For Safe Journey !</h3>
          <div className="stats-grid">
            <div className="stat-item">
               <FaSmile className="text-4xl ml-14  text-green-400" /><br />
              <h4>100%</h4>
              <p>HAPPY CUSTOMERS</p>
            </div>
            <div className="stat-item">
              <FaCarSide className="text-4xl ml-8 text-blue-400" /><br />
              <h4>250+</h4>
              <p>CARS IN FLEET</p>
            </div>
            <div className="stat-item">
              <FaCalendarAlt className="text-4xl ml-14 text-yellow-400" /><br />
              <h4>600+</h4>
              <p>DAYS IN BUSINESS</p>
            </div>
            <div className="stat-item">
                 <FaUserTie className="text-4xl ml-14 text-red-400" /><br />
              <h4>150+</h4>
              <p>QUALIFIED DRIVER</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;