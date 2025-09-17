// ProductsPage.jsx
import { useCart } from "../../../context/CartContext";


export function ProductsPage() {
  const { addToCart, products, loading, error } = useCart();

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-10 text-center text-green-800">
        Catálogo de Productos
      </h1>

      {loading && (
        <p className="text-center text-yellow-600">Cargando productos...</p>
      )}

      {error && (
        <p className="text-center text-red-600">{error}</p>
      )}

      <div className="flex flex-wrap justify-center gap-6">
        {products.map((producto) => (
          <div
            key={producto.id}
            className="w-72 bg-white shadow-md rounded-2xl overflow-hidden hover:shadow-xl transition"
          >
            <img
              src={producto.image}
              alt={producto.title}
              className="w-full h-48 object-cover hover:scale-105 transition-transform duration-300"
            />

            <div className="p-4">
              <h2 className="text-lg font-semibold">{producto.title}</h2>
              <p className="text-gray-600 mt-2">
                Precio:{" "}
                <span className="font-bold text-green-700">
                  ${producto.price}
                </span>
              </p>

              <button
                onClick={() => {
                  console.log("Producto agregado:", producto);
                  addToCart(producto);
                }}
                className="mt-4 w-full bg-yellow-400 text-black font-semibold py-2 rounded-lg hover:bg-yellow-300 transition"
              >
                Agregar al carrito
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
