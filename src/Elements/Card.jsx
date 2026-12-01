import { Link } from "react-router";

function Card({ product }) {
  return (
    <Link
      to={"/detail"}
      state={{ product }}
      className="relative z-0 flex w-fit flex-col justify-center gap-2 rounded-xl border border-black/10 bg-white p-5 shadow-lg duration-300 hover:z-10 hover:scale-105"
    >
      <div className="relative">
        <img src={product?.picture} alt="" className="w-50" />
        <button className="absolute bottom-3 left-1/2 hidden -translate-x-1/2 rounded-2xl bg-black p-7 py-2 whitespace-nowrap text-white duration-300 hover:scale-105">
          Add to Cart
        </button>
      </div>

      <div className="text-left text-black">
        <div className="flex items-center gap-1 py-1">
          {[...Array(product?.rating || 0)].map((_, i) => (
            <img key={i} src="/star.png" alt="⭐" className="w-3" />
          ))}
        </div>

        <p className="w-48 overflow-hidden text-ellipsis whitespace-nowrap">
          {product?.name}
        </p>
        <p>{product?.idStore?.name}</p>
        <p>Rp {product?.price}</p>
      </div>
    </Link>
  );
}
export default Card;
