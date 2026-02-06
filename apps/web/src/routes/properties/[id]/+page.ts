import { error } from '@sveltejs/kit';
import type { Property } from '$lib/data';
import type { PageLoad } from './$types';

export const load: PageLoad = async ({ params }) => {
    // Get in API
    const response = await fetch(`http://localhost:3000/api/properties/${params.id}`);
    const data = await response.json();
    const property = data.data as Property;

    if (!property) {
        throw error(404, {
            message: 'Propriedade não encontrada'
        });
    }

    return {
        property
    };
};
