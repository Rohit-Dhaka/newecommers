
import React, { useState } from "react";
import axios from "axios";
import { backendUrl } from "../App";
import { toast } from "react-toastify";

import {
  Upload,
  ImagePlus,
  PackagePlus,
  FileText,
  Tag,
  Layers,
  IndianRupee,
  Ruler,
  Star,
  Check,
} from "lucide-react";

const Add = ({ token }) => {

  const [image1, setImage1] = useState(false);
  const [image2, setImage2] = useState(false);
  const [image3, setImage3] = useState(false);
  const [image4, setImage4] = useState(false);

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("Men");
  const [subCategory, setSubCategory] = useState("Topwear");
  const [bestseller, setBestseller] = useState(false);
  const [sizes, setSizes] = useState([]);

  const onSubmitHandler = async (e) => {
    e.preventDefault();

    try {
      const formData = new FormData();

      formData.append("name", name);
      formData.append("description", description);
      formData.append("price", price);
      formData.append("category", category);
      formData.append("subCategory", subCategory);
      formData.append("bestseller", bestseller);
      formData.append("sizes", JSON.stringify(sizes));

      image1 && formData.append("image1", image1);
      image2 && formData.append("image2", image2);
      image3 && formData.append("image3", image3);
      image4 && formData.append("image4", image4);

      const response = await axios.post(
        backendUrl + "/api/product/add",
        formData,
        { headers: { token } }
      );

      if (response.data.success) {
        toast.success(response.data.message);

        setName("");
        setDescription("");
        setImage1(false);
        setImage2(false);
        setImage3(false);
        setImage4(false);
        setPrice("");
      } else {
        toast.error(response.data.message);
      }

    } catch (error) {
      console.log(error);
      toast.error(error.message);
    }
  };

  const sizeButton = (size) => (
    <button
      type="button"
      onClick={() =>
        setSizes((prev) =>
          prev.includes(size)
            ? prev.filter((item) => item !== size)
            : [...prev, size]
        )
      }
      className={`min-w-[52px] h-11 px-4 rounded-xl border text-sm font-semibold transition-all duration-200 ${
        sizes.includes(size)
          ? "bg-black text-white border-black shadow-md"
          : "bg-white text-gray-600 border-gray-200 hover:border-gray-400 hover:bg-gray-50"
      }`}
    >
      {size}
    </button>
  );

  return (
    <div className="w-full min-h-screen pb-10">



      <div className="mb-8">

        <div className="flex items-center gap-3">

          <div className="w-11 h-11 rounded-xl bg-black text-white flex items-center justify-center">
            <PackagePlus size={21} />
          </div>

          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              Add Product
            </h1>

            <p className="text-sm text-gray-500 mt-1">
              Create and publish a new product to your store
            </p>
          </div>

        </div>

      </div>

 

      <form
        onSubmit={onSubmitHandler}
        className="max-w-6xl bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden"
      >


        <div className="p-6 sm:p-8 border-b border-gray-100">

          <div className="flex items-start gap-3 mb-6">

            <div className="w-9 h-9 rounded-lg bg-gray-100 flex items-center justify-center">
              <ImagePlus size={18} />
            </div>

            <div>
              <h2 className="font-semibold text-gray-900">
                Product Images
              </h2>

              <p className="text-sm text-gray-500 mt-1">
                Upload up to 4 images of your product
              </p>
            </div>

          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">

           

            <label
              htmlFor="image1"
              className="group relative cursor-pointer"
            >

              <div className="aspect-square rounded-2xl border-2 border-dashed border-gray-200 bg-gray-50 overflow-hidden flex items-center justify-center transition-all duration-200 group-hover:border-black group-hover:bg-gray-100">

                {image1 ? (
                  <img
                    src={URL.createObjectURL(image1)}
                    alt=""
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="flex flex-col items-center gap-2 text-gray-400">
                    <Upload size={24} />
                    <span className="text-xs font-medium">
                      Image 01
                    </span>
                  </div>
                )}

              </div>

              <input
                id="image1"
                hidden
                type="file"
                onChange={(e) =>
                  setImage1(e.target.files[0])
                }
              />

            </label>

            

            <label
              htmlFor="image2"
              className="group relative cursor-pointer"
            >

              <div className="aspect-square rounded-2xl border-2 border-dashed border-gray-200 bg-gray-50 overflow-hidden flex items-center justify-center transition-all duration-200 group-hover:border-black group-hover:bg-gray-100">

                {image2 ? (
                  <img
                    src={URL.createObjectURL(image2)}
                    alt=""
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="flex flex-col items-center gap-2 text-gray-400">
                    <Upload size={24} />
                    <span className="text-xs font-medium">
                      Image 02
                    </span>
                  </div>
                )}

              </div>

              <input
                id="image2"
                hidden
                type="file"
                onChange={(e) =>
                  setImage2(e.target.files[0])
                }
              />

            </label>

          

            <label
              htmlFor="image3"
              className="group relative cursor-pointer"
            >

              <div className="aspect-square rounded-2xl border-2 border-dashed border-gray-200 bg-gray-50 overflow-hidden flex items-center justify-center transition-all duration-200 group-hover:border-black group-hover:bg-gray-100">

                {image3 ? (
                  <img
                    src={URL.createObjectURL(image3)}
                    alt=""
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="flex flex-col items-center gap-2 text-gray-400">
                    <Upload size={24} />
                    <span className="text-xs font-medium">
                      Image 03
                    </span>
                  </div>
                )}

              </div>

              <input
                id="image3"
                hidden
                type="file"
                onChange={(e) =>
                  setImage3(e.target.files[0])
                }
              />

            </label>

          

            <label
              htmlFor="image4"
              className="group relative cursor-pointer"
            >

              <div className="aspect-square rounded-2xl border-2 border-dashed border-gray-200 bg-gray-50 overflow-hidden flex items-center justify-center transition-all duration-200 group-hover:border-black group-hover:bg-gray-100">

                {image4 ? (
                  <img
                    src={URL.createObjectURL(image4)}
                    alt=""
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="flex flex-col items-center gap-2 text-gray-400">
                    <Upload size={24} />
                    <span className="text-xs font-medium">
                      Image 04
                    </span>
                  </div>
                )}

              </div>

              <input
                id="image4"
                hidden
                type="file"
                onChange={(e) =>
                  setImage4(e.target.files[0])
                }
              />

            </label>

          </div>

        </div>

    

        <div className="p-6 sm:p-8 border-b border-gray-100">

          <div className="flex items-start gap-3 mb-6">

            <div className="w-9 h-9 rounded-lg bg-gray-100 flex items-center justify-center">
              <FileText size={18} />
            </div>

            <div>
              <h2 className="font-semibold text-gray-900">
                Basic Information
              </h2>

              <p className="text-sm text-gray-500 mt-1">
                Add the main details of your product
              </p>
            </div>

          </div>

          <div className="space-y-6">

            

            <div>

              <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
                Product Name
              </label>

              <input
                type="text"
                required
                value={name}
                onChange={(e) =>
                  setName(e.target.value)
                }
                placeholder="Enter product name"
                className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 outline-none transition focus:bg-white focus:border-black"
              />

            </div>

            

            <div>

              <label className="text-sm font-semibold text-gray-700 mb-2 block">
                Product Description
              </label>

              <textarea
                required
                value={description}
                onChange={(e) =>
                  setDescription(e.target.value)
                }
                placeholder="Write a detailed description..."
                rows="6"
                className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 outline-none resize-none transition focus:bg-white focus:border-black"
              />

            </div>

          </div>

        </div>



        <div className="p-6 sm:p-8 border-b border-gray-100">

          <div className="flex items-start gap-3 mb-6">

            <div className="w-9 h-9 rounded-lg bg-gray-100 flex items-center justify-center">
              <Tag size={18} />
            </div>

            <div>
              <h2 className="font-semibold text-gray-900">
                Product Details
              </h2>

              <p className="text-sm text-gray-500 mt-1">
                Set category, type and pricing
              </p>
            </div>

          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

     

            <div>

              <label className="text-sm font-semibold text-gray-700 mb-2 block">
                Category
              </label>

              <div className="relative">

                <Layers
                  size={17}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <select
                  value={category}
                  onChange={(e) =>
                    setCategory(e.target.value)
                  }
                  className="w-full appearance-none rounded-xl border border-gray-200 bg-gray-50 pl-10 pr-4 py-3 outline-none focus:bg-white focus:border-black"
                >
                  <option value="Men">Men</option>
                  <option value="Women">Women</option>
                  <option value="Kids">Kids</option>
                </select>

              </div>

            </div>

        

            <div>

              <label className="text-sm font-semibold text-gray-700 mb-2 block">
                Sub Category
              </label>

              <select
                value={subCategory}
                onChange={(e) =>
                  setSubCategory(e.target.value)
                }
                className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 outline-none focus:bg-white focus:border-black"
              >
                <option value="Topwear">
                  Topwear
                </option>

                <option value="Bottomwear">
                  Bottomwear
                </option>

                <option value="Winterwear">
                  Winterwear
                </option>
              </select>

            </div>


            <div>

              <label className="text-sm font-semibold text-gray-700 mb-2 block">
                Product Price
              </label>

              <div className="relative">

                <IndianRupee
                  size={17}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type="number"
                  value={price}
                  onChange={(e) =>
                    setPrice(e.target.value)
                  }
                  placeholder="999"
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 pl-10 pr-4 py-3 outline-none focus:bg-white focus:border-black"
                />

              </div>

            </div>

          </div>

        </div>



        <div className="p-6 sm:p-8 border-b border-gray-100">

          <div className="flex items-start gap-3 mb-5">

            <div className="w-9 h-9 rounded-lg bg-gray-100 flex items-center justify-center">
              <Ruler size={18} />
            </div>

            <div>
              <h2 className="font-semibold text-gray-900">
                Available Sizes
              </h2>

              <p className="text-sm text-gray-500 mt-1">
                Select the sizes available for this product
              </p>
            </div>

          </div>

          <div className="flex flex-wrap gap-3">

            {sizeButton("S")}
            {sizeButton("M")}
            {sizeButton("L")}
            {sizeButton("XL")}
            {sizeButton("XXL")}

          </div>

        </div>



        <div className="p-6 sm:p-8">

          <label
            htmlFor="bestseller"
            className={`flex items-center justify-between gap-4 p-4 rounded-xl border cursor-pointer transition ${
              bestseller
                ? "border-black bg-gray-50"
                : "border-gray-200 hover:bg-gray-50"
            }`}
          >

            <div className="flex items-center gap-3">

              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                  bestseller
                    ? "bg-black text-white"
                    : "bg-gray-100 text-gray-500"
                }`}
              >
                <Star size={18} />
              </div>

              <div>

                <p className="font-semibold text-sm text-gray-900">
                  Add to Bestseller
                </p>

                <p className="text-xs text-gray-500 mt-1">
                  Highlight this product in your store
                </p>

              </div>

            </div>

            <div className="relative">

              <input
                id="bestseller"
                type="checkbox"
                checked={bestseller}
                onChange={() =>
                  setBestseller(
                    (prev) => !prev
                  )
                }
                className="sr-only"
              />

              <div
                className={`w-6 h-6 rounded-md border flex items-center justify-center transition ${
                  bestseller
                    ? "bg-black border-black text-white"
                    : "border-gray-300 bg-white"
                }`}
              >
                {bestseller && (
                  <Check size={15} />
                )}
              </div>

            </div>

          </label>

         

          <button
            type="submit"
            className="mt-6 w-full sm:w-auto min-w-48 inline-flex items-center justify-center gap-2 rounded-xl bg-black text-white px-7 py-3 font-semibold text-sm hover:bg-gray-800 hover:shadow-lg transition-all duration-200 active:scale-[0.98]"
          >

            <PackagePlus size={18} />

            Add Product

          </button>

        </div>

      </form>

    </div>
  );
};

export default Add;
