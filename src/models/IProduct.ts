type Labels = 'popular' | 
            'good deal' | 
            'best for dogs' | 
            'best for cats' | 
            'best for fish' | 
            'best for birds' | 
            'sale';

export interface IProduct {
    id: number;
    title: string;
    description?: string;
    price: number;
    category: string;
    weight?: number;
    amount?: number;
    sale?: number;
    labels?: Labels[];
}