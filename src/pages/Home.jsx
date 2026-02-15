function Home() {
  const products = [
    { id: 1, name: "Shoes", price: "₹999" },
    { id: 2, name: "T-Shirt", price: "₹499" },
    { id: 3, name: "Watch", price: "₹1999" },
  ];

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Products</h1>

      <div className="grid grid-cols-3 gap-6">
        {products.map((item) => (
          <div key={item.id} className="bg-white p-4 shadow rounded">
            <h2 className="text-xl font-semibold text-amber-200">
              {item.name}
            </h2>
            <p className="text-gray-600">{item.price}</p>
            <button className="mt-3 bg-blue-700 text-white px-4 py-2 rounded">
              Add to cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
export default Home;
