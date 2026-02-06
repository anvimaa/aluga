import { error } from '@sveltejs/kit';
import { PROPERTIES } from '$lib/data';
import type { PageLoad } from './$types';

export const load: PageLoad = ({ params }) => {
    const property = PROPERTIES.find((p) => p.id === params.id);

    if (!property) {
        throw error(404, {
            message: 'Propriedade não encontrada'
        });
    }

    return {
        property
    };
};
