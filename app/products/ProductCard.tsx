import Image from "next/image";

interface ProductItem {
  id: number;
  title: string;
  price: number;
  image: string;
}

interface ProductProps {
  product: ProductItem;
}

const ProductCard = ({ product }: ProductProps) => {
  return (
    <div className="flex flex-col items-center bg-white p-4 rounded-xl shadow hover:shadow-lg transition">

      <div className="h-40 flex items-center justify-center">
        <Image
          src={product.image}
          alt={product.title}
          width={120}
          height={160}
          className="object-contain"
        />
      </div>

      <div className="mt-3 text-center">
        <h2 className="text-xs font-semibold line-clamp-2">
          {product.title}
        </h2>

        <p className="text-sm font-bold text-pink-600 mt-2">
          ${product.price.toFixed(2)}
        </p>

        <button className="mt-2 text-xs bg-pink-600 text-white px-4 py-1 rounded-full hover:bg-pink-700 transition">
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;