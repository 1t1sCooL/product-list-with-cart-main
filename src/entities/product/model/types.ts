export interface ProductImages {
  thumbnail: string;
  mobile: string;
  tablet: string;
  desktop: string;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  priceCents: number;
  images: ProductImages;
}

/** Shape of an entry in the challenge's `data.json`. */
export interface RawProduct {
  image: ProductImages;
  name: string;
  category: string;
  price: number;
}
