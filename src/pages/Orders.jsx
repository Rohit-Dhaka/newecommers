
import React, { useEffect, useState } from "react";
import axios from "axios";
import { backendUrl, currency } from "../App";
import { toast } from "react-toastify";


import {
  Package,
  MapPin,
  Phone,
  Mail,
  CalendarDays,
  CreditCard,
  CircleCheck,
  Clock3,
  Truck,
  XCircle,
  ChevronDown,
  User,
  Hash,
  IndianRupee,
} from "lucide-react";

const Orders = ({ token }) => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [updatingOrder, setUpdatingOrder] = useState(null);



  const fetchAllOrders = async () => {
    if (!token) return;

    try {
      setLoading(true);

      const response = await axios.post(
        backendUrl + "/api/order/list",
        {},
        {
          headers: {
            token,
          },
        }
      );

      console.log("ALL ORDERS:", response.data);

      if (response.data.success) {
        setOrders(
          [...response.data.orders].reverse()
        );
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      console.log("FETCH ORDERS ERROR:", error);

      toast.error(
        error.response?.data?.message ||
          error.message
      );
    } finally {
      setLoading(false);
    }
  };

  

  const statusHandler = async (event, orderId) => {
    const status = event.target.value;

    try {
      setUpdatingOrder(orderId);

      const response = await axios.post(
        backendUrl + "/api/order/status",
        {
          orderId,
          status,
        },
        {
          headers: {
            token,
          },
        }
      );

      if (response.data.success) {
        toast.success("Order status updated");
        
        await fetchAllOrders();
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      console.log("STATUS UPDATE ERROR:", error);

      toast.error(
        error.response?.data?.message ||
          error.message
      );
    } finally {
      setUpdatingOrder(null);
    }
  };


  const getStatusIcon = (status) => {
    switch (status) {
      case "Order Placed":
        return <Package size={17} />;

      case "Processing":
        return <Clock3 size={17} />;

      case "Shipped":
        return <Truck size={17} />;

      case "Out for Delivery":
        return <Truck size={17} />;

      case "Delivered":
        return <CircleCheck size={17} />;

      case "Cancelled":
        return <XCircle size={17} />;

      default:
        return <Package size={17} />;
    }
  };



  const getStatusStyle = (status) => {
    switch (status) {
      case "Order Placed":
        return "bg-blue-50 text-blue-700 border-blue-200";

      case "Processing":
        return "bg-yellow-50 text-yellow-700 border-yellow-200";

      case "Shipped":
        return "bg-purple-50 text-purple-700 border-purple-200";

      case "Out for Delivery":
        return "bg-orange-50 text-orange-700 border-orange-200";

      case "Delivered":
        return "bg-green-50 text-green-700 border-green-200";

      case "Cancelled":
        return "bg-red-50 text-red-700 border-red-200";

      default:
        return "bg-gray-50 text-gray-700 border-gray-200";
    }
  };



  useEffect(() => {
    fetchAllOrders();
  }, [token]);

  return (
    <div className="w-full min-h-screen">



      <div className="mb-8">

        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">

          <div>

            <div className="flex items-center gap-3">

              <div className="w-11 h-11 rounded-xl bg-black text-white flex items-center justify-center">
                <Package size={22} />
              </div>

              <div>

                <h2 className="text-3xl font-bold text-gray-900">
                  Orders
                </h2>

                <p className="text-gray-500 text-sm mt-1">
                  Manage and track customer orders
                </p>

              </div>

            </div>

          </div>

     

          <div className="bg-white border border-gray-200 rounded-xl px-5 py-3">

            <p className="text-xs text-gray-400 uppercase tracking-wide">
              Total Orders
            </p>

            <p className="text-xl font-bold text-gray-900">
              {orders.length}
            </p>

          </div>

        </div>

      </div>



      {loading && orders.length === 0 ? (

        <div className="flex flex-col items-center justify-center py-24">

          <div className="w-10 h-10 border-2 border-gray-200 border-t-black rounded-full animate-spin"></div>

          <p className="text-gray-500 text-sm mt-4">
            Loading orders...
          </p>

        </div>

      ) : orders.length === 0 ? (

        /* =================================
            EMPTY
        ================================= */

        <div className="bg-white border border-gray-200 rounded-2xl py-20 flex flex-col items-center justify-center">

          <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center">

            <Package
              size={28}
              className="text-gray-400"
            />

          </div>

          <h3 className="font-semibold text-gray-800 mt-5">
            No Orders Found
          </h3>

          <p className="text-gray-400 text-sm mt-1">
            Customer orders will appear here.
          </p>

        </div>

      ) : (

        /* =================================
            ORDER LIST
        ================================= */

        <div className="space-y-5">

          {orders.map((order) => (

            <div
              key={order._id}
              className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300"
            >

     

              <div className="px-5 sm:px-6 py-4 border-b border-gray-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">

                <div className="flex items-center gap-3">

                  <div className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center">

                    <Package
                      size={19}
                      className="text-gray-700"
                    />

                  </div>

                  <div>

                    <div className="flex items-center gap-2">

                      <Hash
                        size={14}
                        className="text-gray-400"
                      />

                      <p className="text-sm font-semibold text-gray-900">
                        {order._id.slice(-8).toUpperCase()}
                      </p>

                    </div>

                    <div className="flex items-center gap-1.5 mt-1">

                      <CalendarDays
                        size={13}
                        className="text-gray-400"
                      />

                      <p className="text-xs text-gray-500">
                        {new Date(
                          order.date
                        ).toLocaleDateString(
                          "en-IN",
                          {
                            day: "2-digit",
                            month: "short",
                            year: "numeric",
                          }
                        )}
                      </p>

                    </div>

                  </div>

                </div>


                <div
                  className={`inline-flex items-center gap-2 self-start sm:self-auto px-3 py-1.5 rounded-full border text-xs font-semibold ${getStatusStyle(
                    order.status
                  )}`}
                >
                  {getStatusIcon(order.status)}

                  {order.status}
                </div>

              </div>

           

              <div className="p-5 sm:p-6">

                <div className="grid grid-cols-1 xl:grid-cols-[1.8fr_1fr_1fr] gap-7">

               

                  <div>


                    <div>

                      <p className="text-xs uppercase tracking-wider text-gray-400 font-semibold mb-3">
                        Order Items
                      </p>

                      <div className="space-y-3">

                        {order.items.map(
                          (item, itemIndex) => (

                            <div
                              key={itemIndex}
                              className="flex items-center gap-4 bg-gray-50 rounded-xl p-3"
                            >

                              <div className="w-12 h-12 rounded-lg bg-white border border-gray-200 flex items-center justify-center flex-shrink-0">

                                <Package
                                  size={20}
                                  className="text-gray-400"
                                />

                              </div>

                              <div className="flex-1 min-w-0">

                                <p className="font-semibold text-sm text-gray-900 truncate">
                                  {item.name}
                                </p>

                                <div className="flex flex-wrap items-center gap-2 mt-1">

                                  <span className="text-xs text-gray-500">
                                    Qty: {item.quantity}
                                  </span>

                                  {item.size && (
                                    <>
                                      <span className="text-gray-300">
                                        •
                                      </span>

                                      <span className="text-xs text-gray-500">
                                        Size: {item.size}
                                      </span>
                                    </>
                                  )}

                                </div>

                              </div>

                              <p className="font-semibold text-sm text-gray-900">
                                {currency}
                                {item.price}
                              </p>

                            </div>

                          )
                        )}

                      </div>

                    </div>

                

                    <div className="mt-7">

                      <p className="text-xs uppercase tracking-wider text-gray-400 font-semibold mb-3">
                        Customer Details
                      </p>

                      <div className="border border-gray-200 rounded-xl p-4">

                        <div className="flex items-start gap-3">

                          <div className="w-9 h-9 rounded-lg bg-gray-100 flex items-center justify-center flex-shrink-0">

                            <User size={17} />

                          </div>

                          <div>

                            <p className="font-semibold text-gray-900">
                              {
                                order.address
                                  .firstName
                              }{" "}
                              {
                                order.address
                                  .lastName
                              }
                            </p>

                            <div className="flex items-center gap-2 mt-2">

                              <Mail
                                size={13}
                                className="text-gray-400"
                              />

                              <p className="text-xs text-gray-500">
                                {
                                  order.address
                                    .email
                                }
                              </p>

                            </div>

                            <div className="flex items-center gap-2 mt-1">

                              <Phone
                                size={13}
                                className="text-gray-400"
                              />

                              <p className="text-xs text-gray-500">
                                {
                                  order.address
                                    .phone
                                }
                              </p>

                            </div>

                          </div>

                        </div>

                        <div className="flex items-start gap-2 mt-4 pt-4 border-t border-gray-100">

                          <MapPin
                            size={15}
                            className="text-gray-400 mt-0.5 flex-shrink-0"
                          />

                          <p className="text-xs leading-5 text-gray-500">

                            {
                              order.address
                                .street
                            }
                            ,{" "}
                            {
                              order.address
                                .city
                            }
                            ,{" "}
                            {
                              order.address
                                .state
                            }
                            ,{" "}
                            {
                              order.address
                                .country
                            }{" "}
                            -{" "}
                            {
                              order.address
                                .zipcode
                            }

                          </p>

                        </div>

                      </div>

                    </div>

                  </div>

                 
                  <div>

                    <p className="text-xs uppercase tracking-wider text-gray-400 font-semibold mb-3">
                      Payment Details
                    </p>

                    <div className="border border-gray-200 rounded-xl overflow-hidden">

                    

                      <div className="p-4 border-b border-gray-100">

                        <div className="flex items-center justify-between">

                          <div className="flex items-center gap-2">

                            <IndianRupee
                              size={16}
                              className="text-gray-400"
                            />

                            <span className="text-sm text-gray-500">
                              Total Amount
                            </span>

                          </div>

                          <span className="text-xl font-bold text-gray-900">
                            {currency}
                            {order.amount}
                          </span>

                        </div>

                      </div>

                   

                      <div className="p-4 border-b border-gray-100">

                        <div className="flex items-center gap-2 mb-1">

                          <CreditCard
                            size={15}
                            className="text-gray-400"
                          />

                          <p className="text-xs text-gray-400 uppercase">
                            Method
                          </p>

                        </div>

                        <p className="font-semibold text-sm text-gray-800">
                          {order.paymentMethod}
                        </p>

                      </div>

                  

                      <div className="p-4">

                        <p className="text-xs text-gray-400 uppercase mb-2">
                          Payment Status
                        </p>

                        <div
                          className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold ${
                            order.payment
                              ? "bg-green-50 text-green-700"
                              : "bg-yellow-50 text-yellow-700"
                          }`}
                        >

                          {order.payment ? (
                            <CircleCheck size={14} />
                          ) : (
                            <Clock3 size={14} />
                          )}

                          {order.payment
                            ? "Paid"
                            : "Pending"}

                        </div>

                      </div>

                    </div>

                  </div>

              

                  <div>

                    <p className="text-xs uppercase tracking-wider text-gray-400 font-semibold mb-3">
                      Update Order
                    </p>

                    <div className="border border-gray-200 rounded-xl p-4">

                      <div className="flex items-center gap-3 mb-4">

                        <div
                          className={`w-10 h-10 rounded-xl flex items-center justify-center ${getStatusStyle(
                            order.status
                          )}`}
                        >
                          {getStatusIcon(
                            order.status
                          )}
                        </div>

                        <div>

                          <p className="text-xs text-gray-400">
                            Current Status
                          </p>

                          <p className="font-semibold text-sm text-gray-900">
                            {order.status}
                          </p>

                        </div>

                      </div>

                      <div className="relative">

                        <select
                          value={order.status}
                          onChange={(event) =>
                            statusHandler(
                              event,
                              order._id
                            )
                          }
                          disabled={
                            updatingOrder ===
                            order._id
                          }
                          className="appearance-none w-full rounded-xl border border-gray-200 px-4 py-3 pr-10 bg-gray-50 text-sm font-medium text-gray-800 outline-none cursor-pointer hover:bg-white focus:bg-white focus:border-black transition"
                        >

                          <option value="Order Placed">
                            Order Placed
                          </option>

                          <option value="Processing">
                            Processing
                          </option>

                          <option value="Shipped">
                            Shipped
                          </option>

                          <option value="Out for Delivery">
                            Out for Delivery
                          </option>

                          <option value="Delivered">
                            Delivered
                          </option>

                          <option value="Cancelled">
                            Cancelled
                          </option>

                        </select>

                        <ChevronDown
                          size={17}
                          className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400"
                        />

                      </div>

                      {updatingOrder ===
                        order._id && (
                        <p className="text-xs text-gray-400 mt-2">
                          Updating status...
                        </p>
                      )}

                    </div>

                   

                    <div className="mt-4 space-y-2">

                      <div className="flex items-center gap-2 text-xs text-gray-500">

                        <CircleCheck
                          size={14}
                          className="text-green-500"
                        />

                        Customer will see the
                        updated status.

                      </div>

                      <div className="flex items-center gap-2 text-xs text-gray-500">

                        <Truck
                          size={14}
                          className="text-gray-400"
                        />

                        Status changes are
                        saved instantly.

                      </div>

                    </div>

                  </div>

                </div>

              </div>

     

              <div className="px-5 sm:px-6 py-3 bg-gray-50 border-t border-gray-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">

                <div className="flex items-center gap-2">

                  <Package
                    size={14}
                    className="text-gray-400"
                  />

                  <p className="text-xs text-gray-500">
                    {order.items.length}{" "}
                    {order.items.length === 1
                      ? "product"
                      : "products"}{" "}
                    in this order
                  </p>

                </div>

                <p className="text-xs text-gray-400">
                  Order ID: {order._id}
                </p>

              </div>

            </div>

          ))}

        </div>

      )}

    </div>
  );
};

export default Orders;
