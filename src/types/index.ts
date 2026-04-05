export interface Product {
  id: string
  title: string
  price: number
  description: string
  condition: 'new' | 'used'
  image1: string | null
  image2: string | null
  image3: string | null
  featured: boolean
  created_at: string
}

export type ProductFormData = Omit<Product, 'id' | 'created_at'>

export interface FilterState {
  search: string
  condition: 'all' | 'new' | 'used'
}
