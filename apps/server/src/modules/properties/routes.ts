import type { FastifyInstance } from "fastify";
import { propertyController } from "./controller";
import type { CreatePropertyDTO, PropertyFilters, UpdatePropertyDTO } from "./types";

export async function propertyRoutes(fastify: FastifyInstance) {
    // Get all properties with optional filters
    fastify.get<{ Querystring: PropertyFilters }>("/api/properties", async (request, reply) => {
        return propertyController.getAllProperties(request, reply);
    });

    // Get a single property by ID
    fastify.get<{ Params: { id: string } }>("/api/properties/:id", async (request, reply) => {
        return propertyController.getPropertyById(request, reply);
    });

    // Create a new property
    fastify.post<{ Body: CreatePropertyDTO }>("/api/properties", async (request, reply) => {
        return propertyController.createProperty(request, reply);
    });

    // Update an existing property
    fastify.put<{ Params: { id: string }; Body: UpdatePropertyDTO }>("/api/properties/:id", async (request, reply) => {
        return propertyController.updateProperty(request, reply);
    });

    // Delete a property
    fastify.delete<{ Params: { id: string } }>("/api/properties/:id", async (request, reply) => {
        return propertyController.deleteProperty(request, reply);
    });
}
