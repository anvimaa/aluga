import type { FastifyReply, FastifyRequest } from "fastify";
import { ZodError } from "zod";
import { propertyService } from "./service";
import type { CreatePropertyDTO, PropertyFilters, UpdatePropertyDTO } from "./types";
import {
    createPropertySchema,
    propertyFiltersSchema,
    propertyIdSchema,
    updatePropertySchema,
} from "./validators";

export class PropertyController {
    /**
     * Get all properties with optional filters
     */
    async getAllProperties(
        request: FastifyRequest<{ Querystring: PropertyFilters }>,
        reply: FastifyReply,
    ) {
        try {
            const filters = propertyFiltersSchema.parse(request.query);
            const properties = await propertyService.getAllProperties(filters);

            return reply.status(200).send({
                success: true,
                data: properties,
                count: properties.length,
            });
        } catch (error) {
            if (error instanceof ZodError) {
                return reply.status(400).send({
                    success: false,
                    error: "Validation error",
                    details: error.issues,
                });
            }

            request.log.error(error);
            return reply.status(500).send({
                success: false,
                error: "Internal server error",
            });
        }
    }

    /**
     * Get a single property by ID
     */
    async getPropertyById(
        request: FastifyRequest<{ Params: { id: string } }>,
        reply: FastifyReply,
    ) {
        try {
            const { id } = propertyIdSchema.parse(request.params);
            const property = await propertyService.getPropertyById(id);

            if (!property) {
                return reply.status(404).send({
                    success: false,
                    error: "Property not found",
                });
            }

            return reply.status(200).send({
                success: true,
                data: property,
            });
        } catch (error) {
            if (error instanceof ZodError) {
                return reply.status(400).send({
                    success: false,
                    error: "Validation error",
                    details: error.issues,
                });
            }

            request.log.error(error);
            return reply.status(500).send({
                success: false,
                error: "Internal server error",
            });
        }
    }

    /**
     * Create a new property
     */
    async createProperty(
        request: FastifyRequest<{ Body: CreatePropertyDTO }>,
        reply: FastifyReply,
    ) {
        try {
            const data = createPropertySchema.parse(request.body);
            const property = await propertyService.createProperty(data);

            return reply.status(201).send({
                success: true,
                data: property,
                message: "Property created successfully",
            });
        } catch (error) {
            if (error instanceof ZodError) {
                return reply.status(400).send({
                    success: false,
                    error: "Validation error",
                    details: error.issues,
                });
            }

            request.log.error(error);
            return reply.status(500).send({
                success: false,
                error: "Internal server error",
            });
        }
    }

    /**
     * Update an existing property
     */
    async updateProperty(
        request: FastifyRequest<{ Params: { id: string }; Body: UpdatePropertyDTO }>,
        reply: FastifyReply,
    ) {
        try {
            const { id } = propertyIdSchema.parse(request.params);
            const data = updatePropertySchema.parse(request.body);

            const property = await propertyService.updateProperty(id, data);

            if (!property) {
                return reply.status(404).send({
                    success: false,
                    error: "Property not found",
                });
            }

            return reply.status(200).send({
                success: true,
                data: property,
                message: "Property updated successfully",
            });
        } catch (error) {
            if (error instanceof ZodError) {
                return reply.status(400).send({
                    success: false,
                    error: "Validation error",
                    details: error.issues,
                });
            }

            request.log.error(error);
            return reply.status(500).send({
                success: false,
                error: "Internal server error",
            });
        }
    }

    /**
     * Delete a property
     */
    async deleteProperty(
        request: FastifyRequest<{ Params: { id: string } }>,
        reply: FastifyReply,
    ) {
        try {
            const { id } = propertyIdSchema.parse(request.params);
            const deleted = await propertyService.deleteProperty(id);

            if (!deleted) {
                return reply.status(404).send({
                    success: false,
                    error: "Property not found",
                });
            }

            return reply.status(200).send({
                success: true,
                message: "Property deleted successfully",
            });
        } catch (error) {
            if (error instanceof ZodError) {
                return reply.status(400).send({
                    success: false,
                    error: "Validation error",
                    details: error.issues,
                });
            }

            request.log.error(error);
            return reply.status(500).send({
                success: false,
                error: "Internal server error",
            });
        }
    }
}

export const propertyController = new PropertyController();
