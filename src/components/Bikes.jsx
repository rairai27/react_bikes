const bikes = [
  {
    name: "Road Bike",
    image:
      "https://plus.unsplash.com/premium_photo-1661963005592-182d602c6a3f?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8bW90b3JiaWtlfGVufDB8fDB8fHww%3D%3D",
  },
  {
    name: "Big Bike",
    image:
      "https://images.unsplash.com/photo-1609630875171-b1321377ee65?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bW90b3JiaWtlfGVufDB8fDB8fHww%3D%3D",
  },
  {
    name: "Mountain Bike",
    image:
      "https://plus.unsplash.com/premium_photo-1683442814148-78aa260ac18e?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fGJpa2V8ZW58MHx8MHx8fDA%3D%3D",
  },
];

const Bikes = () => {
  return (
    <section className="bg-gray-200 py-16">
      <h2 className="text-center text-2xl font-bold mb-10">Our Bikes</h2>

      <div className="max-w-6xl mx-auto grid gap-6 px-4 md:grid-cols-3">
        {bikes.map((bike, index) => (
          <div
            key={index}
            className="bg-white rounded-xl overflow-hidden shadow-md"
          >
            <img
              src={bike.image}
              alt={bike.name}
              className="w-full h-48 object-cover"
            />
            <div className="p-3 text-sm text-gray-700">{bike.name}</div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Bikes;
