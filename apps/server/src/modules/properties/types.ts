export interface Host {
    id: string;
    name: string;
    image: string;
    joined: string;
}

export interface Property {
    id: string;
    title: string;
    location: string;
    price: number;
    rating: number;
    reviewsCount: number;
    imageUrl: string;
    images: string[];
    beds: number;
    baths: number;
    guests: number;
    description: string;
    amenities: string[];
    category: string;
    host: Host;
}

export interface CreatePropertyDTO {
    title: string;
    location: string;
    price: number;
    imageUrl: string;
    images: string[];
    beds: number;
    baths: number;
    guests: number;
    description: string;
    amenities: string[];
    category: string;
    host: {
        name: string;
        image: string;
        joined: string;
    };
}

export interface UpdatePropertyDTO {
    title?: string;
    location?: string;
    price?: number;
    rating?: number;
    reviewsCount?: number;
    imageUrl?: string;
    images?: string[];
    beds?: number;
    baths?: number;
    guests?: number;
    description?: string;
    amenities?: string[];
    category?: string;
}

export interface PropertyFilters {
    category?: string;
    location?: string;
    minPrice?: number;
    maxPrice?: number;
    minBeds?: number;
    minBaths?: number;
    minGuests?: number;
}
