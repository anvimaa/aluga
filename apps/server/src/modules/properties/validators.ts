import { z } from "zod";

export const hostSchema = z.object({
    name: z.string().min(1, "Host name is required"),
    image: z.string().url("Host image must be a valid URL"),
    joined: z.string().min(1, "Joined date is required"),
});

export const createPropertySchema = z.object({
    title: z.string().min(1, "Title is required"),
    location: z.string().min(1, "Location is required"),
    price: z.number().positive("Price must be positive"),
    imageUrl: z.string().url("Image URL must be valid"),
    images: z.array(z.string().url()).min(1, "At least one image is required"),
    beds: z.number().int().positive("Beds must be a positive integer"),
    baths: z.number().int().positive("Baths must be a positive integer"),
    guests: z.number().int().positive("Guests must be a positive integer"),
    description: z.string().min(10, "Description must be at least 10 characters"),
    amenities: z.array(z.string()).min(1, "At least one amenity is required"),
    category: z.string().min(1, "Category is required"),
    host: hostSchema,
});

export const updatePropertySchema = z.object({
    title: z.string().min(1).optional(),
    location: z.string().min(1).optional(),
    price: z.number().positive().optional(),
    rating: z.number().min(0).max(5).optional(),
    reviewsCount: z.number().int().nonnegative().optional(),
    imageUrl: z.string().url().optional(),
    images: z.array(z.string().url()).optional(),
    beds: z.number().int().positive().optional(),
    baths: z.number().int().positive().optional(),
    guests: z.number().int().positive().optional(),
    description: z.string().min(10).optional(),
    amenities: z.array(z.string()).optional(),
    category: z.string().min(1).optional(),
});

export const propertyFiltersSchema = z.object({
    category: z.string().optional(),
    location: z.string().optional(),
    minPrice: z.coerce.number().positive().optional(),
    maxPrice: z.coerce.number().positive().optional(),
    minBeds: z.coerce.number().int().positive().optional(),
    minBaths: z.coerce.number().int().positive().optional(),
    minGuests: z.coerce.number().int().positive().optional(),
});

export const propertyIdSchema = z.object({
    id: z.string().min(1, "Property ID is required"),
});
