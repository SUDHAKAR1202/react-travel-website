const Testimonial = ({ name, comment, rating, location }) => {
  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      <p className="italic mb-4">"{comment}"</p>
      <p className="font-bold">{name}</p>
      <p className="text-sm text-gray-600">{location}</p>
      <p className="text-yellow-500">{"⭐".repeat(rating)}</p>
    </div>
  );
};

export default Testimonial;
