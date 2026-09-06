
import axios from "axios";
import React, { useEffect, useState } from "react";
import { backendUrl, currency } from "../App";
import { toast } from "react-toastify";

import {
  Package,
  Trash2,
  Tag,
  IndianRupee,
  Search,
  Plus,
  ImageOff,
  RefreshCw,
  AlertTriangle,
} from "lucide-react";

const List = ({ token }) => {
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null);
  const [search, setSearch] = useState("");

  const fetchList = async () => {
    try {
      setLoading(true);

      const response = await axios.get(
        backendUrl + "/api/product/list"
      );

      console.log("PRODUCT LIST:", response.data);

      if (response.data.success) {
        setList(response.data.products || []);
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      console.log("FETCH PRODUCT ERROR:", error);

      toast.error(
        error.response?.data?.message ||
          error.message
      );
    } finally {
      setLoading(false);
    }
  };


  const removeProduct = async (id) => {
    const product = list.find(
      (item) => item._id === id
    );

    const confirmDelete = window.confirm(
      `Are you sure you want to delete "${
        product?.name || "this product"
      }"?`
    );

    if (!confirmDelete) {
      return;
    }

    try {
      setDeletingId(id);

      const response = await axios.post(
        backendUrl + "/api/product/remove",
        {
          id,
        },
        {
          headers: {
            token,
          },
        }
      );

      if (response.data.success) {
        toast.success(
          response.data.message ||
            "Product removed successfully"
        );

        await fetchList();
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      console.log("REMOVE PRODUCT ERROR:", error);

      toast.error(
        error.response?.data?.message ||
          error.message
      );
    } finally {
      setDeletingId(null);
    }
  };

 

  const filteredList = list.filter((item) => {
    const searchText = search.toLowerCase();

    return (
      item.name
        ?.toLowerCase()
        .includes(searchText) ||
      item.category
        ?.toLowerCase()
        .includes(searchText)
    );
  });


  useEffect(() => {
    fetchList();
  }, []);

  return (
    <div className="w-full">



      <div className="mb-8">

        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5">

          <div>

            <div className="flex items-center gap-3">

              <div className="w-11 h-11 rounded-xl bg-black text-white flex items-center justify-center">
                <Package size={22} />
              </div>

              <div>

                <h2 className="text-3xl font-bold text-gray-900">
                  Products
                </h2>

                <p className="text-gray-500 text-sm mt-1">
                  Manage your store products
                </p>

              </div>

            </div>

          </div>

          

          <div className="flex items-center gap-3">

            <div className="bg-white border border-gray-200 rounded-xl px-5 py-3">

              <p className="text-xs text-gray-400 uppercase tracking-wide">
                Total Products
              </p>

              <p className="text-xl font-bold text-gray-900">
                {list.length}
              </p>

            </div>

          </div>

        </div>

      </div>


      <div className="bg-white border border-gray-200 rounded-2xl p-4 mb-5">

        <div className="flex flex-col sm:flex-row gap-3">

        

          <div className="relative flex-1">

            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type="text"
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
              placeholder="Search products or category..."
              className="w-full pl-11 pr-4 py-3 rounded-xl border border-gray-200 bg-gray-50 outline-none text-sm focus:bg-white focus:border-black transition"
            />

          </div>

    

          <button
            onClick={fetchList}
            disabled={loading}
            className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-gray-200 bg-white text-sm font-medium hover:bg-gray-50 transition disabled:opacity-50"
          >

            <RefreshCw
              size={17}
              className={
                loading
                  ? "animate-spin"
                  : ""
              }
            />

            Refresh

          </button>

        </div>

      </div>

    
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">

     

        <div className="hidden md:grid grid-cols-[90px_2.5fr_1.2fr_1fr_100px] items-center bg-gray-50 border-b border-gray-200 px-6 py-4 text-xs uppercase tracking-wider font-semibold text-gray-500">

          <p>Image</p>

          <p>Product</p>

          <p>Category</p>

          <p>Price</p>

          <p className="text-center">
            Action
          </p>

        </div>

    

        {loading ? (

          <div className="py-20 flex flex-col items-center justify-center">

            <div className="w-10 h-10 border-2 border-gray-200 border-t-black rounded-full animate-spin"></div>

            <p className="text-sm text-gray-500 mt-4">
              Loading products...
            </p>

          </div>

        ) : filteredList.length === 0 ? (

          /* =================================
              EMPTY
          ================================= */

          <div className="py-20 flex flex-col items-center justify-center">

            <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center">

              {search ? (
                <Search
                  size={26}
                  className="text-gray-400"
                />
              ) : (
                <Package
                  size={26}
                  className="text-gray-400"
                />
              )}

            </div>

            <h3 className="font-semibold text-gray-800 mt-5">
              {search
                ? "No products found"
                : "No products available"}
            </h3>

            <p className="text-gray-400 text-sm mt-1">
              {search
                ? "Try searching with another name or category."
                : "Your products will appear here."}
            </p>

          </div>

        ) : (

          /* =================================
              PRODUCT LIST
          ================================= */

          <div className="divide-y divide-gray-100">

            {filteredList.map(
              (item, index) => (

                <div
                  key={
                    item._id || index
                  }
                  className="group px-5 sm:px-6 py-5 hover:bg-gray-50 transition duration-200"
                >

                 

                  <div className="hidden md:grid grid-cols-[90px_2.5fr_1.2fr_1fr_100px] items-center gap-4">

           

                    <div className="w-16 h-16 rounded-xl overflow-hidden bg-gray-100 border border-gray-200">

                      {item.image?.length > 0 ? (

                        <img
                          src={item.image[0]}
                          alt={item.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                        />

                      ) : (

                        <div className="w-full h-full flex items-center justify-center">

                          <ImageOff
                            size={20}
                            className="text-gray-400"
                          />

                        </div>

                      )}

                    </div>

             

                    <div className="min-w-0">

                      <h3 className="font-semibold text-gray-900 truncate">
                        {item.name}
                      </h3>

                      <p className="text-xs text-gray-400 mt-1">
                        Product ID:{" "}
                        {item._id?.slice(
                          -8
                        )}
                      </p>

                    </div>


                    <div className="flex items-center gap-2">

                      <Tag
                        size={15}
                        className="text-gray-400"
                      />

                      <p className="text-sm text-gray-600">
                        {item.category}
                      </p>

                    </div>

                  

                    <div className="flex items-center gap-1">

                      <IndianRupee
                        size={15}
                        className="text-gray-400"
                      />

                      <p className="font-semibold text-gray-900">
                        {currency}
                        {item.price}
                      </p>

                    </div>

                

                    <div className="flex justify-center">

                      <button
                        onClick={() =>
                          removeProduct(
                            item._id
                          )
                        }
                        disabled={
                          deletingId ===
                          item._id
                        }
                        className="w-10 h-10 rounded-xl flex items-center justify-center bg-red-50 text-red-600 hover:bg-red-600 hover:text-white transition duration-200 disabled:opacity-50"
                        title="Delete product"
                      >

                        {deletingId ===
                        item._id ? (

                          <div className="w-4 h-4 border-2 border-red-300 border-t-red-600 rounded-full animate-spin"></div>

                        ) : (

                          <Trash2
                            size={17}
                          />

                        )}

                      </button>

                    </div>

                  </div>

              

                  <div className="md:hidden flex items-center gap-4">

                

                    <div className="w-16 h-16 rounded-xl overflow-hidden bg-gray-100 border border-gray-200 flex-shrink-0">

                      {item.image?.length > 0 ? (

                        <img
                          src={item.image[0]}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />

                      ) : (

                        <div className="w-full h-full flex items-center justify-center">

                          <ImageOff
                            size={19}
                            className="text-gray-400"
                          />

                        </div>

                      )}

                    </div>

                  

                    <div className="flex-1 min-w-0">

                      <h3 className="font-semibold text-gray-900 truncate">
                        {item.name}
                      </h3>

                      <div className="flex items-center gap-2 mt-1">

                        <Tag
                          size={13}
                          className="text-gray-400"
                        />

                        <span className="text-xs text-gray-500">
                          {item.category}
                        </span>

                      </div>

                      <p className="font-semibold text-sm text-gray-900 mt-1">
                        {currency}
                        {item.price}
                      </p>

                    </div>

              

                    <button
                      onClick={() =>
                        removeProduct(
                          item._id
                        )
                      }
                      disabled={
                        deletingId ===
                        item._id
                      }
                      className="w-10 h-10 flex-shrink-0 rounded-xl bg-red-50 text-red-600 flex items-center justify-center hover:bg-red-600 hover:text-white transition"
                    >

                      {deletingId ===
                      item._id ? (

                        <div className="w-4 h-4 border-2 border-red-300 border-t-red-600 rounded-full animate-spin"></div>

                      ) : (

                        <Trash2
                          size={17}
                        />

                      )}

                    </button>

                  </div>

                </div>

              )
            )}

          </div>

        )}

      </div>

    

      {!loading &&
        filteredList.length > 0 && (
          <div className="mt-4 flex items-center justify-between text-xs text-gray-400">

            <p>
              Showing{" "}
              <span className="font-semibold text-gray-600">
                {filteredList.length}
              </span>{" "}
              of{" "}
              <span className="font-semibold text-gray-600">
                {list.length}
              </span>{" "}
              products
            </p>

            {search && (
              <p>
                Search:{" "}
                <span className="text-gray-700 font-medium">
                  "{search}"
                </span>
              </p>
            )}

          </div>
        )}

    </div>
  );
};

export default List;
