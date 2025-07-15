// "use client"

// import { useState } from "react"
// import Image from "next/image"
// import { Star, Minus, Plus } from "lucide-react"
// import { useCart } from "@/contexts/CartContext"
// import { getProductById } from "@/lib/products"
// import { notFound } from "next/navigation"

// interface ProductPageProps {
//   params: {
//     id: string
//   }
// }

// export default function ProductPage({ params }: ProductPageProps) {
//   const [quantity, setQuantity] = useState(1)
//   const { dispatch } = useCart()

//   const product = getProductById(Number.parseInt(params.id))

//   if (!product) {
//     notFound()
//   }

//   const handleAddToCart = () => {
//     for (let i = 0; i < quantity; i++) {
//       dispatch({
//         type: "ADD_TO_CART",
//         payload: {
//           id: product.id,
//           title: product.title,
//           price: product.price,
//           image: product.image,
//         },
//       })
//     }
//   }

//   const incrementQuantity = () => setQuantity((prev) => prev + 1)
//   const decrementQuantity = () => setQuantity((prev) => Math.max(1, prev - 1))

//   return (
//     <div className="container mx-auto px-4 py-8">
//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
//         {/* Image Section */}
//         <div className="aspect-square relative">
//           <Image
//             src={product.image || "/placeholder.svg"}
//             alt={product.title}
//             fill
//             className="object-cover rounded-lg"
//           />
//         </div>

//         {/* Details Section */}
//         <div className="space-y-6">
//           <div>
//             <h1 className="text-3xl font-bold text-gray-900 mb-2">{product.title}</h1>
//             <div className="flex items-center space-x-2 mb-4">
//               <div className="flex items-center">
//                 {[...Array(5)].map((_, i) => (
//                   <Star
//                     key={i}
//                     className={`w-5 h-5 ${
//                       i < Math.floor(product.rating?.rate || 0) ? "text-yellow-400 fill-current" : "text-gray-300"
//                     }`}
//                   />
//                 ))}
//               </div>
//               <span className="text-gray-600">({product.rating?.count || 0} reviews)</span>
//             </div>
//           </div>

//           <div className="text-3xl font-bold text-gray-900">${product.price.toFixed(2)}</div>

//           <div>
//             <h3 className="text-lg font-semibold mb-2">Description</h3>
//             <p className="text-gray-700 leading-relaxed">{product.description}</p>
//           </div>

//           <div>
//             <h3 className="text-lg font-semibold mb-2">Category</h3>
//             <span className="inline-block bg-gray-100 text-gray-800 px-3 py-1 rounded-full text-sm capitalize">
//               {product.category}
//             </span>
//           </div>

//           {/* Quantity Selector */}
//           <div>
//             <h3 className="text-lg font-semibold mb-2">Quantity</h3>
//             <div className="flex items-center space-x-3">
//               <button onClick={decrementQuantity} className="p-2 border border-gray-300 rounded-md hover:bg-gray-50">
//                 <Minus className="w-4 h-4" />
//               </button>
//               <span className="text-xl font-semibold w-12 text-center">{quantity}</span>
//               <button onClick={incrementQuantity} className="p-2 border border-gray-300 rounded-md hover:bg-gray-50">
//                 <Plus className="w-4 h-4" />
//               </button>
//             </div>
//           </div>

//           {/* Add to Cart Button */}
//           <button
//             onClick={handleAddToCart}
//             className="w-full bg-blue-600 text-white py-3 px-6 rounded-md hover:bg-blue-700 transition-colors text-lg font-semibold"
//           >
//             Add to Cart
//           </button>
//         </div>
//       </div>
//     </div>
//   )
// }
"use client";

import { useState, use } from "react";
import Image from "next/image";
import { Star, Minus, Plus } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import { getProductById } from "@/lib/products";
import { notFound } from "next/navigation";

interface ProductPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default function ProductPage({ params }: ProductPageProps) {
  const [quantity, setQuantity] = useState(1);
  const { dispatch } = useCart();

  // Unwrap the params Promise using React.use()
  const resolvedParams = use(params);
  const product = getProductById(Number.parseInt(resolvedParams.id));

  if (!product) {
    notFound();
  }

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      dispatch({
        type: "ADD_TO_CART",
        payload: {
          id: product.id,
          title: product.title,
          price: product.price,
          image: product.image,
        },
      });
    }
  };

  const incrementQuantity = () => setQuantity((prev) => prev + 1);
  const decrementQuantity = () => setQuantity((prev) => Math.max(1, prev - 1));

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Image Section */}
        <div className="aspect-square relative">
          <Image
            src={product.image || "/placeholder.svg"}
            alt={product.title}
            fill
            className="object-cover rounded-lg"
          />
        </div>

        {/* Details Section */}
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              {product.title}
            </h1>
            <div className="flex items-center space-x-2 mb-4">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-5 h-5 ${
                      i < Math.floor(product.rating?.rate || 0)
                        ? "text-yellow-400 fill-current"
                        : "text-gray-300"
                    }`}
                  />
                ))}
              </div>
              <span className="text-gray-600">
                ({product.rating?.count || 0} reviews)
              </span>
            </div>
          </div>

          <div className="text-3xl font-bold text-gray-900">
            ${product.price.toFixed(2)}
          </div>

          <div>
            <h3 className="text-lg font-semibold text-gray-400 mb-2">Description</h3>
            <p className="text-black leading-relaxed">
              {product.description}
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-gray-400 mb-2">Category</h3>
            <span className="inline-block bg-gray-100 text-gray-800 px-3 py-1 rounded-full text-sm capitalize">
              {product.category}
            </span>
          </div>

          {/* Quantity Selector */}
          <div>
            <h3 className="text-lg font-semibold text-gray-400 mb-2">Quantity</h3>
            <div className="flex items-center space-x-3">
              <button
                onClick={decrementQuantity}
                className="p-2 border text-black rounded-md hover:bg-gray-50"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="text-xl text-black font-semibold w-12 text-center">
                {quantity}
              </span>
              <button
                onClick={incrementQuantity}
                className="p-2 border text-black rounded-md hover:bg-gray-50"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Add to Cart Button */}
          <button
            onClick={handleAddToCart}
            className="w-full bg-blue-600 text-white py-3 px-6 rounded-md hover:bg-blue-700 transition-colors text-lg font-semibold"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
