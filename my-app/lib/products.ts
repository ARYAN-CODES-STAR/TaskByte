import type { Product } from "./types"

// Mock product data - in a real app, this would come from an API
export const mockProducts: Product[] = [
  {
    id: 1,
    title: "Running Shoes",
    price: 89.99,
    description: "Comfortable running shoes for daily exercise",
    category: "clothing",
    image: "/placeholder.svg?height=300&width=300",
    rating: { rate: 4.5, count: 120 },
  },
  {
    id: 2,
    title: "Wireless Headphones",
    price: 159.99,
    description: "High-quality wireless headphones with noise cancellation",
    category: "electronics",
    image: "/placeholder.svg?height=300&width=300",
    rating: { rate: 4.8, count: 89 },
  },
  {
    id: 3,
    title: "Backpack",
    price: 49.99,
    description: "Durable backpack for school and travel",
    category: "clothing",
    image: "/placeholder.svg?height=300&width=300",
    rating: { rate: 4.2, count: 156 },
  },
  {
    id: 4,
    title: "Smartwatch",
    price: 299.99,
    description: "Advanced smartwatch with health tracking",
    category: "electronics",
    image: "/placeholder.svg?height=300&width=300",
    rating: { rate: 4.6, count: 203 },
  },
  {
    id: 5,
    title: "Sunglasses",
    price: 79.99,
    description: "Stylish sunglasses with UV protection",
    category: "clothing",
    image: "/placeholder.svg?height=300&width=300",
    rating: { rate: 4.3, count: 67 },
  },
  {
    id: 6,
    title: "Digital Camera",
    price: 599.99,
    description: "Professional digital camera for photography",
    category: "electronics",
    image: "/placeholder.svg?height=300&width=300",
    rating: { rate: 4.7, count: 45 },
  },
  {
    id: 7,
    title: "T-shirt",
    price: 24.99,
    description: "Comfortable cotton t-shirt",
    category: "clothing",
    image: "/placeholder.svg?height=300&width=300",
    rating: { rate: 4.1, count: 234 },
  },
  {
    id: 8,
    title: "Smartphone",
    price: 699.99,
    description: "Latest smartphone with advanced features",
    category: "electronics",
    image: "/placeholder.svg?height=300&width=300",
    rating: { rate: 4.9, count: 312 },
  },
]

export function getProducts(filters?: {
  category?: string
  minPrice?: number
  maxPrice?: number
  search?: string
}): Product[] {
  let filteredProducts = [...mockProducts]

  if (filters?.category && filters.category !== "all") {
    filteredProducts = filteredProducts.filter(
      (product) => product.category.toLowerCase() === filters.category?.toLowerCase(),
    )
  }

  if (filters?.minPrice !== undefined) {
    filteredProducts = filteredProducts.filter((product) => product.price >= filters.minPrice!)
  }

  if (filters?.maxPrice !== undefined) {
    filteredProducts = filteredProducts.filter((product) => product.price <= filters.maxPrice!)
  }

  if (filters?.search) {
    const searchTerm = filters.search.toLowerCase()
    filteredProducts = filteredProducts.filter(
      (product) =>
        product.title.toLowerCase().includes(searchTerm) ||
        product.description.toLowerCase().includes(searchTerm) ||
        product.category.toLowerCase().includes(searchTerm),
    )
  }

  return filteredProducts
}

export function getProductById(id: number): Product | undefined {
  return mockProducts.find((product) => product.id === id)
}
