import axios from "axios";
import { useEffect, useState } from "react";
import { IoCartOutline } from "react-icons/io5";
import { useParams } from "react-router-dom";
import { useCart } from "../context/useCart";

const SingleProduct = () => {
  const { addToCart } = useCart();
  const { id } = useParams();
  const [singlepage, setSinglepage] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError(false);
    axios
      .get(`https://dummyjson.com/products/${id}`, {
        signal: controller.signal,
      })
      .then((res) => setSinglepage(res.data))
      .catch((requestError) => {
        if (!axios.isCancel(requestError)) {
          setError(true);
          console.error("Unable to load product:", requestError);
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, [id]);

  if (loading) {
    return <p className="my-20 text-center" role="status">Loading product...</p>;
  }

  if (error || !singlepage) {
    return (
      <p className="my-20 text-center" role="alert">
        This product could not be found.
      </p>
    );
  }

  return (
    <div>
      <h1 className="mx-5 mt-5 text-sm text-gray-500">
        <span>Home</span> / <span>Products</span> /{" "}
        <span>{singlepage.title}</span>
      </h1>
      <div className="my-15 grid grid-cols-1 gap-5 md:grid-cols-2">
        <div className="grid items-center justify-center">
          <img
            className="w-72 object-contain"
            src={singlepage.thumbnail || singlepage.images?.[0]}
            alt={singlepage.title}
          />
        </div>
        <div className="flex flex-col justify-center px-5">
          <h2 className="text-2xl font-semibold">{singlepage.title}</h2>
          <p className="text-gray-500">{singlepage.category}</p>
          <p className="my-5 font-semibold text-red-700">
            ${singlepage.price.toFixed(2)}
          </p>
          <p className="text-gray-800">{singlepage.description}</p>
          <label className="my-8 flex items-center gap-5">
            Quantity
            <input
              className="w-20"
              type="number"
              min="1"
              max={singlepage.stock || undefined}
              value={quantity}
              onChange={(event) =>
                setQuantity(
                  Math.max(
                    1,
                    Math.min(
                      Number(singlepage.stock) || Infinity,
                      Number(event.target.value) || 1
                    )
                  )
                )
              }
            />
          </label>
          <button
            className="flex w-fit items-center justify-center gap-2 rounded-md bg-red-700 p-3 font-semibold text-white"
            onClick={() => addToCart(singlepage, quantity)}
          >
            <IoCartOutline size={22} />
            Add to cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default SingleProduct;
