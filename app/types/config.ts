export interface Variant {
    id: string;
    label: string;
    color: string;
    image: string;
}

export interface Model {
    id: string;
    name: string;
    description: string;
    variants: Variant[];
}
