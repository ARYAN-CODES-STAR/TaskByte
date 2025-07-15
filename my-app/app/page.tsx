// import Sidebar from "@/components/Sidebar";
// import ProductGrid from "@/components/ProductGrid";
// import { getProducts } from "@/lib/products";

// interface HomePageProps {
//   searchParams: {
//     category?: string;
//     minPrice?: string;
//     maxPrice?: string;
//     search?: string;
//   };
// }

// export default function HomePage({ searchParams }: HomePageProps) {
//   const filters = {
//     category: searchParams.category,
//     minPrice: searchParams.minPrice
//       ? Number.parseInt(searchParams.minPrice)
//       : undefined,
//     maxPrice: searchParams.maxPrice
//       ? Number.parseInt(searchParams.maxPrice)
//       : undefined,
//     search: searchParams.search,
//   };

//   const products = getProducts(filters);

//   return (
//     <div className="container mx-auto px-4 py-6">
//       <div className="flex gap-6 bg-white">
//         <Sidebar />
//         <ProductGrid products={products} />
//       </div>
//     </div>
//   );
// }

import Sidebar from "@/components/Sidebar";
import ProductGrid from "@/components/ProductGrid";
import { getProducts } from "@/lib/products";
import { Suspense } from "react";

export default async function HomePage({
  searchParams,
}: {
  searchParams: { category?: string; minPrice?: string; maxPrice?: string; search?: string }
}) {
  const filters = {
    category: searchParams.category,
    minPrice: searchParams.minPrice ? Number.parseInt(searchParams.minPrice) : undefined,
    maxPrice: searchParams.maxPrice ? Number.parseInt(searchParams.maxPrice) : undefined,
    search: searchParams.search,
  };

  const products = getProducts(filters);

  return (
    <div className="container mx-auto px-4 py-6">
      <div className="flex gap-6 bg-white">
        <Suspense fallback={<div>Loading filters...</div>}>
          <Sidebar />
        </Suspense>
        <ProductGrid products={products} />
      </div>
    </div>
  );
}