import { useEffect, useState } from "react";

const Products = () => {
  const [products, setProducts] = useState([]);
  const loadProducts = async () => {
    try {
      const res = await fetch("https://dummyjson.com/products");
      const data = await res.json();
      setProducts(data.products);
      console.log(data.products);
    } catch (error) {
      console.log("Error:", error);
    }
  };
  useEffect(() => {
    loadProducts();
  }, []);

return (
  <div className="min-h-screen bg-[#F8F6F1] px-5 md:px-12 py-10">

    {/* Header */}
    <div className="max-w-7xl mx-auto mb-12">

      <div className="flex justify-between items-center border-b border-stone-300 pb-5 mb-10">
        <h2 className="text-2xl font-black tracking-tight text-stone-800">
          OBJECT<span className="text-orange-500">.</span>
        </h2>

        <span className="text-xs tracking-[3px] text-stone-500 uppercase">
          Curated Marketplace
        </span>
      </div>

      <div className="flex flex-col md:flex-row justify-between md:items-end gap-5">

        <div>
          <p className="text-orange-600 font-semibold tracking-[4px] text-xs mb-4">
            THE EVERYDAY EDIT
          </p>

          <h1 className="text-5xl md:text-7xl font-serif text-stone-900 leading-tight">
            Find your <br />
            <span className="italic text-orange-500">next favourite.</span>
          </h1>

          <p className="text-stone-500 mt-5">
            A collection of things worth discovering.
          </p>
        </div>

        <div className="bg-white rounded-2xl px-7 py-5 shadow-sm">
          <p className="text-xs text-stone-400 uppercase tracking-widest">
            Our Collection
          </p>
          <p className="text-4xl font-serif text-stone-900 mt-1">
            {products.length}
          </p>
          <p className="text-xs text-orange-500 mt-1">
            Products available
          </p>
        </div>

      </div>
    </div>

    {/* Products */}
    <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">

      {products.map((item) => (
        <div
          key={item.id}
          className="group bg-white rounded-[28px] p-3 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-500"
        >

          {/* Image */}
          <div className="relative bg-[#F2EFE8] rounded-[22px] h-60 flex items-center justify-center overflow-hidden">

            <span className="absolute top-4 left-4 text-xs font-bold text-stone-500 tracking-widest">
              NO. {String(item.id).padStart(3, "0")}
            </span>

            <img
              src={item.thumbnail}
              alt={item.title}
              className="w-full h-48 object-contain group-hover:scale-110 transition-transform duration-500"
            />

            <span className="absolute bottom-3 right-3 bg-white rounded-full px-3 py-1 text-xs text-stone-600">
              ★ {item.rating}
            </span>

          </div>

          {/* Product Details */}
          <div className="px-3 pt-5 pb-3">

            <h2 className="text-lg font-semibold text-stone-800 line-clamp-1">
              {item.title}
            </h2>

            <p className="text-xs text-stone-400 mt-2 mb-5">
              {item.reviews.length} Customer Reviews
            </p>

            <div className="flex justify-between items-center border-t border-stone-100 pt-4">

              <div>
                <p className="text-xs uppercase tracking-widest text-stone-400">
                  Price
                </p>
                <p className="text-2xl font-bold text-stone-900">
                  ${item.price}
                </p>
              </div>

              <button className="bg-[#E9784B] text-white px-5 py-3 rounded-full text-sm font-semibold hover:bg-stone-900 transition-colors duration-300">
                Add +
              </button>

            </div>
          </div>

        </div>
      ))}

    </div>

    {/* Footer */}
    <div className="max-w-7xl mx-auto mt-16 pt-6 border-t border-stone-300 flex justify-between text-xs text-stone-400">
      <p>OBJECT. © 2026</p>
      <p>Thoughtfully curated.</p>
    </div>

  </div>
);
};
export default Products;