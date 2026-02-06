import prisma from "@alugua/db";
import type {
    CreatePropertyDTO,
    Property,
    PropertyFilters,
    UpdatePropertyDTO,
} from "./types";

export class PropertyService {
    /**
     * Get all properties with optional filters
     */
    async getAllProperties(filters: PropertyFilters = {}): Promise<Property[]> {
        const {
            category,
            location,
            minPrice,
            maxPrice,
            minBeds,
            minBaths,
            minGuests,
        } = filters;

        const properties = await prisma.property.findMany({
            where: {
                ...(category && { category }),
                ...(location && { location: { contains: location } }),
                ...(minPrice && { price: { gte: minPrice } }),
                ...(maxPrice && { price: { lte: maxPrice } }),
                ...(minBeds && { beds: { gte: minBeds } }),
                ...(minBaths && { baths: { gte: minBaths } }),
                ...(minGuests && { guests: { gte: minGuests } }),
            },
            include: {
                host: true,
            },
            orderBy: {
                createdAt: "desc",
            },
        });

        return properties.map(this.formatProperty);
    }

    /**
     * Get a single property by ID
     */
    async getPropertyById(id: string): Promise<Property | null> {
        const property = await prisma.property.findUnique({
            where: { id },
            include: {
                host: true,
            },
        });

        if (!property) {
            return null;
        }

        return this.formatProperty(property);
    }

    /**
     * Create a new property
     */
    async createProperty(data: CreatePropertyDTO): Promise<Property> {
        // First, create or find the host
        const host = await prisma.host.create({
            data: {
                name: data.host.name,
                image: data.host.image,
                joined: data.host.joined,
            },
        });

        // Create the property
        const property = await prisma.property.create({
            data: {
                title: data.title,
                location: data.location,
                price: data.price,
                imageUrl: data.imageUrl,
                images: JSON.stringify(data.images),
                beds: data.beds,
                baths: data.baths,
                guests: data.guests,
                description: data.description,
                amenities: JSON.stringify(data.amenities),
                category: data.category,
                hostId: host.id,
            },
            include: {
                host: true,
            },
        });

        return this.formatProperty(property);
    }

    /**
     * Update an existing property
     */
    async updateProperty(
        id: string,
        data: UpdatePropertyDTO,
    ): Promise<Property | null> {
        const existingProperty = await prisma.property.findUnique({
            where: { id },
        });

        if (!existingProperty) {
            return null;
        }

        const property = await prisma.property.update({
            where: { id },
            data: {
                ...(data.title && { title: data.title }),
                ...(data.location && { location: data.location }),
                ...(data.price !== undefined && { price: data.price }),
                ...(data.rating !== undefined && { rating: data.rating }),
                ...(data.reviewsCount !== undefined && {
                    reviewsCount: data.reviewsCount,
                }),
                ...(data.imageUrl && { imageUrl: data.imageUrl }),
                ...(data.images && { images: JSON.stringify(data.images) }),
                ...(data.beds !== undefined && { beds: data.beds }),
                ...(data.baths !== undefined && { baths: data.baths }),
                ...(data.guests !== undefined && { guests: data.guests }),
                ...(data.description && { description: data.description }),
                ...(data.amenities && { amenities: JSON.stringify(data.amenities) }),
                ...(data.category && { category: data.category }),
            },
            include: {
                host: true,
            },
        });

        return this.formatProperty(property);
    }

    /**
     * Delete a property
     */
    async deleteProperty(id: string): Promise<boolean> {
        try {
            await prisma.property.delete({
                where: { id },
            });
            return true;
        } catch (error) {
            return false;
        }
    }

    /**
     * Format property from database to API response
     */
    private formatProperty(property: any): Property {
        return {
            id: property.id,
            title: property.title,
            location: property.location,
            price: property.price,
            rating: property.rating,
            reviewsCount: property.reviewsCount,
            imageUrl: property.imageUrl,
            images: JSON.parse(property.images),
            beds: property.beds,
            baths: property.baths,
            guests: property.guests,
            description: property.description,
            amenities: JSON.parse(property.amenities),
            category: property.category,
            host: {
                id: property.host.id,
                name: property.host.name,
                image: property.host.image,
                joined: property.host.joined,
            },
        };
    }
}

export const propertyService = new PropertyService();
