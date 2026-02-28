import ProductCard from "./ProductCard";

interface ProductItem {
  id: number;
  title: string;
  price: number;
  image: string;
}

const ProductPage = async () => {
  const res = await fetch("https://fakestoreapi.com/products?limit=10", {
    cache: "no-store",
  });

  const products: ProductItem[] = await res.json();

  const today = new Date().toLocaleString();

  return (
    <main className="p-10">
      <p className="text-xs text-gray-500 mb-2">
        {today}
      </p>

      <h1 className="text-2xl font-bold mb-6">
        Our Products
      </h1>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </main>
  );
};

export default ProductPage;