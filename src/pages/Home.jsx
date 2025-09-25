import Hero from '../components/Hero';
import ServiceCard from '../components/ServiceCard';
import PackageCard from '../components/PackageCard';
import Testimonial from '../components/Testimonial';
import Slider from 'react-slick';
import { motion } from 'framer-motion';



const Home = () => {
  const services = [
    {
      icon: '✈️',
      title: 'Flight Booking',
      description: 'Affordable domestic & international flights'
    },
    {
      icon: '🏨',
      title: 'Hotel Reservation',
      description: 'Find the perfect accommodation for your trip'
    },
    {
      icon: '🚗',
      title: 'Car Rentals',
      description: 'Hire vehicles for local and outstation trips'
    }
  ];

  const packages = [
    {
      title: "Bhubaneswar Sightseeing and Puri Drop Taxi Package",
      price: "3,119.00 (For 4 Person)",
      duration: "1Day",
      image: "bhubaneshwar sightseeing.jpg",
      includes: ["3-star accommodation", "Daily breakfast", "Sightseeing tours", "AC transportation"]
    },
    {
      title: "Puri Konark Bhubaneswar Puri Taxi Package",
      price: "3,378.00 (For 4 Person)",
      duration: "1Day",
      image: "konark package.jpg",
      includes: ["3-star accommodation", "Daily breakfast", "Sightseeing tours", "AC transportation"]
    },
    {
      title: "Daringbadi Hill Station Taxi Tour Package",
      price: "10,135.00 (For 4 Person)",
      duration: "3Days",
      image: "Daringbadi package.jpg",
      includes: ["3-star accommodation", "Daily breakfast", "Sightseeing tours", "AC transportation"]
    },
    {
      title: "Diamond Triangle Buddhist Heritage Tour Package",
      price: "12,214.00 (For 4 Person)",
      duration: "4Days",
      image: "Diamond triangle package.jpg",
      includes: ["3-star accommodation", "Daily breakfast", "Sightseeing tours", "AC transportation"]
    },
    {
      title: "NJP / Bagdogra International Airport / Siliguri to Darjeeling Taxi Dro",
      price: "3,119.00 (For 4 Person)",
      duration: "1Day",
      image: "siliguri package.jpeg",
      includes: ["3-star accommodation", "Daily breakfast", "Sightseeing tours", "AC transportation"]
    }


  ];

  const testimonials = [
    {
      name: "Rahul Sharma",
      comment: "Excellent service! The team at Utkal Yatra Travels made our honeymoon trip to Bali absolutely memorable.",
      rating: 5,
      location: "Mumbai"
    },
    {
      name: "Priya Patel",
      comment: "Our family vacation to Thailand was perfectly organized. Every detail was taken care of, from flights to local tours.",
      rating: 5,
      location: "Delhi"
    },
      {
    name: "Amit Verma",
    comment: "Very professional service. Booked my Europe trip and everything was seamless from start to finish.",
    rating: 4,
    location: "Bangalore",
  },
    {
    name: "Rohit Singh",
    comment: "Affordable packages with great quality service. Highly recommend for international trips.",
    rating: 4,
    location: "Hyderabad",
  }
  ];

  const settings = {
    dots: true,
    infinite: true,
    speed: 600,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 2 } },
      { breakpoint: 600, settings: { slidesToShow: 1 } },
    ],
  };

  const Testimonialsettings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 2,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    responsive: [
      {
        breakpoint: 768, // mobile
        settings: { slidesToShow: 1 },
      },
    ],
  };


  return (
    <div>
      <Hero />

      {/* Services Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Our Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
              >
                <ServiceCard key={index} {...service} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Packages Section */}
      <section className="py-16">
        <div className="container mx-auto px-4 h-full">
          <h2 className="text-3xl font-bold text-center mb-12">Popular Packages</h2>
          <div className="w-full">
            <Slider {...settings}>
              {packages.map((pkg, index) => (
                <div key={index} className="px-3 h-full flex">
                 
                  <PackageCard key={index} {...pkg} className="w-full h-full" />
                </div>
              ))}
            </Slider>
          </div>

        </div>

      </section>

      {/* Testimonials */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">What Our Clients Say</h2>
         
            <Slider {...Testimonialsettings}>
            {testimonials.map((testimonial, index) => (
                <Testimonial key={index} {...testimonial} />   
            ))}
             </Slider>
         
        </div>
      </section>
    </div>
  );
}


export default Home;