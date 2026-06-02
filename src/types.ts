export interface ColorOption {
  name: string;
  hex: string;
  imageUrl: string;
}

export interface ProductSpecs {
  lensWidth: number;
  bridgeWidth: number;
  templeLength: number;
  frameType: string;
  material: string;
}

export interface Review {
  id: string;
  username: string;
  rating: number;
  date: string;
  comment: string;
  recommended: boolean;
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  modelCode: string;
  price: number;
  rating: number;
  reviewsCount: number;
  description: string;
  sizeInfo: string[];
  colorOptions: ColorOption[];
  mainImage: string;
  galleryImages: string[];
  shape: 'Oval' | 'Round' | 'Square' | 'Heart' | 'Diamond' | 'Aviation' | 'Geometric';
  gender: 'Unisex' | 'Men' | 'Women';
  type: 'Eyeglasses' | 'Sunglasses';
  tags: string[];
  specs: ProductSpecs;
  reviews: Review[];
  featured?: boolean;
}

export interface CartItem {
  id: string; // unique cart item id (e.g., product_id + color + size)
  product: Product;
  quantity: number;
  selectedColor: ColorOption;
  selectedSize: string;
}

export interface SavedLook {
  id: string;
  imageUrl: string;
  timestamp: string;
  analyzedFaceShape?: string;
  associatedProductId?: string;
}

export interface FaceShapeRecommendation {
  shape: string;
  characteristics: string;
  hairstyles: string;
  recommendedStyles: string;
  recommendedFramesText: string;
}
