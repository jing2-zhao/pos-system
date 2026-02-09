/// <reference types="vite/client" />

// 1. 在这里定义基础类型
interface CartItem {
  id: number
  name: string
  price: number
  quantity: number
}

interface Product {
  id: number
  barcode: string
  name: string
  price: number
  stock: number
  detail?: string
}

// 2. 直接扩展 Window 接口
// 不需要 declare global，因为这个文件本身就是全局环境声明
interface Window {
  api: {
    // --- 销售 & 收银 ---
    createSale: (cart: CartItem[]) => Promise<{ success: boolean; error?: string }>
    getSalesAnalytics: () => Promise<{ success: boolean; data; error?: string }>
    getAllSales: () => Promise<{ success: boolean; data; error?: string }>

    // --- 打印 ---
    printReceipt: (data) => Promise<{ success: boolean; error?: string }>

    // --- 商品管理 ---
    addProduct: (product: Omit<Product, 'id'>) => Promise<{ success: boolean; error?: string }>
    updateProduct: (product: Product) => Promise<{ success: boolean; error?: string }>
    deleteProduct: (id: number) => Promise<{ success: boolean; error?: string }>
    getAllProducts: () => Promise<{ success: boolean; data; error?: string }>
  }
}
