export type Labels = 
    'popular' | 
    'good deal' | 
    'best for dogs' | 
    'best for cats' | 
    'best for fish' | 
    'best for birds' | 
    'sale';

export type Category = 
    'all' |
    'cats' |
    'dogs' |
    'birds' |
    'fish';

export interface IProduct {
    id: string;
    title: string;
    description?: string;
    img_url: string;
    price: number;
    category: Category;
    weight?: number;
    amount?: number;
    sale?: number;
    labels?: Labels[];
}