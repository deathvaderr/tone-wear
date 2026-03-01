export default function ShopSimilar() {
  const items = [
    "Beige Linen Shirt",
    "Tailored Trousers",
    "Minimal Sneakers",
    "Luxury Watch",
  ];

  return (
    <section className="mt-24">
      <h2 className="text-3xl mb-10 text-center font-semibold">
        Shop Similar
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {items.map((item) => (
          <div
            key={item}
            className="glass p-6 rounded-xl hover:scale-105 transition-transform"
          >
            <div className="h-40 bg-gray-800 mb-4" />
            <p>{item}</p>
          </div>
        ))}
      </div>
    </section>
  );
}