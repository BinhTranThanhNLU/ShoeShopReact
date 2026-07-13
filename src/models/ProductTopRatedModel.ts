export interface ProductTopRatedModel {
    id: number;
    name: string;
    price: number;
    discountPercent: number | null;
    image: string; 
    positiveCount?: number;
}