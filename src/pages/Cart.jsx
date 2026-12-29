import { useCart } from "../context/useCart";
import { RiDeleteBin6Line } from "react-icons/ri";
import { LuNotebookText } from "react-icons/lu";
import { CiDeliveryTruck } from "react-icons/ci";
import { IoBagHandle } from "react-icons/io5";
import notfound from "../assets/empty.json";
import Lottie from "lottie-react";
import { useNavigate } from "react-router-dom";

const Cart = () => {
  const { cartdata, removeFromCart, updateQuantity } = useCart();
  const totalprice = cartdata.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );
  const deliveryCharge = 0;
  const handlingCharge = cartdata.length > 0 ? 5 : 0;
  const grandTotal = totalprice + deliveryCharge + handlingCharge;
  const Navigation = useNavigate();

  return (
    <div className=" grid justify-center w-full  items-center md:mx-1 my-15">
      {cartdata.length > 0 ? (
        <div>
          <h1 className=" text-2xl ml-[7vw] font-bold">
            My Cart({cartdata.reduce((count, item) => count + item.quantity, 0)})
          </h1>

          {cartdata?.map((item) => {
            return (
              <div key={item.id} className="  flex justify-center items-center">
                <div className=" bg-gray-100  md:w-[88%] grid grid-cols-2 gap-20 justify-center  my-5 mx-2  items-center">
                  <div className=" flex items-center gap-5">
                    <img
                      className="w-20 h-25 object-contain"
                      src={item.thumbnail || item.images?.[0]}
                      alt={item.title}
                    />

                    <div className="text-lg font-semibold">
                      {" "}
                      <h1 className=" line-clamp-">{item.title}</h1>
                      <span className=" text-red-500">${item.price.toFixed(2)}</span>
                    </div>
                  </div>
                  <div className=" flex justify-around items-center ">
                    <div className=" bg-red-600 px-3 rounded-sm py-1 font-semibold text-white flex items-center justify-between">
                      <button
                        type="button"
                        aria-label={`Decrease ${item.title} quantity`}
                        onClick={() => updateQuantity(item.id, "decrease")}
                        className="mr-4"
                      >
                        -
                      </button>
                      <span>{item.quantity}</span>
                      <button
                        type="button"
                        aria-label={`Increase ${item.title} quantity`}
                        onClick={() => updateQuantity(item.id, "increase")}
                        className="ml-4"
                      >
                        +
                      </button>
                    </div>
                    <button
                      type="button"
                      aria-label={`Remove ${item.title} from cart`}
                      onClick={() => removeFromCart(item.id)}
                      className="  text-red-600  shadow-xl shadow-gray-200 hover:bg-gray-200 m-auto w-10 h-10 rounded-full p-2 text-center"
                    >
                      <RiDeleteBin6Line size={25} />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="text-center">
          <h1>Oh no!Your cart is empty</h1>
          <div className=" flex justify-center items-center">
            <Lottie
              animationData={notfound}
              className="w-[500px]"
              classID="w-[500px]"
            />
          </div>
          <button
            onClick={() => Navigation("/products")}
            className=" bg-red-600 mx-5 my-2 p-2 rounded-md"
          >
            Continue Shopping
          </button>
        </div>
      )}

      {cartdata.length > 0 && (
        <div className="my-8 w-full max-w-2xl px-4">
          <div className="rounded-lg p-5 shadow-xl">
          <h2 className="flex font-bold">Bill details</h2>
          <div className=" grid grid-cols-2 justify-center ">
            <div className="grid  gap-2">
              <div>
                <h1 className="flex ">
                  <span className="mt-1">
                    <LuNotebookText />{" "}
                  </span>
                  <p className=" ">items total</p>
                </h1>
              </div>
              <div>
                <h1 className="flex">
                  {" "}
                  <span>
                    <CiDeliveryTruck size={22} />
                  </span>
                  <p>Delivery Charge</p>
                </h1>
              </div>

              <div>
                <h1 className="flex">
                  <span>
                    <IoBagHandle />
                  </span>
                  Handling Charge
                </h1>
              </div>
            </div>
            <div className=" grid justify-end mr-2">
              <h1>${totalprice.toFixed(2)}</h1>
              <h1>
                {deliveryCharge === 0 ? (
                  <span className="text-red-500">FREE</span>
                ) : (
                  `$${deliveryCharge.toFixed(2)}`
                )}
              </h1>
              <h1>${handlingCharge.toFixed(2)}</h1>
            </div>
          </div>
          <hr className=" text-gray-300" />
          <div>
            <div className=" flex justify-between mx-2">
              <h1 className=" font-semibold">Grand total</h1>
              <p className=" font-semibold">${grandTotal.toFixed(2)}</p>
            </div>
            <h2 className=" mx-2 my-4 text-gray-700">
              Promo codes are not available yet
            </h2>
            <div className=" flex justify-around gap-x-5 mx-2 my-4">
              <input
                placeholder="Unavailable"
                className=" w-full p-1"
                type="text"
                disabled
              />
            </div>
            <div className="m-auto flex flex-col items-center justify-center">
              <button
                type="button"
                disabled
                title="Online checkout is not available yet"
                className="w-full cursor-not-allowed rounded-md bg-gray-400 p-2 text-amber-50"
              >
                Checkout unavailable
              </button>
              <p className="mt-2 text-center text-sm text-gray-500">
                Online checkout is not connected yet.
              </p>
            </div>
          </div>
        </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
