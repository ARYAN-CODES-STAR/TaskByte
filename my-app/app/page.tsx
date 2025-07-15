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

interface HomePageProps {
  searchParams: Promise<{
    category?: string;
    minPrice?: string;
    maxPrice?: string;
    search?: string;
  }>;
}

export default async function HomePage({ searchParams }: HomePageProps) {
  // Await the searchParams before using its properties
  const params = await searchParams;
  
  const filters = {
    category: params.category,
    minPrice: params.minPrice
      ? Number.parseInt(params.minPrice)
      : undefined,
    maxPrice: params.maxPrice
      ? Number.parseInt(params.maxPrice)
      : undefined,
    search: params.search,
  };

  const products = getProducts(filters);

  return (
    <div className="container mx-auto px-4 py-6">
      <div className="flex gap-6 bg-white">
        <Sidebar />
        <ProductGrid products={products} />
      </div>
    </div>
  );
}