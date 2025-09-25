const PackageCard = ({ title, price, duration, image, includes }) => {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden">
      <img src={image} alt={title} className="w-full h-48 object-cover" />
      <div className="p-4">
        <h3 className="text-lg font-bold">{title}</h3>
        <p className="text-gray-600">{duration}</p>
        <p className="text-primary font-semibold mt-2">₹{price}</p>
      </div>
    </div>
  );
};

export default PackageCard;
