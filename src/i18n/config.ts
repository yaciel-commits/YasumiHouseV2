import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
    en: {
        translation: {
            welcome: {
                title_yasumi: 'YASUMI',
                title_house: ' HOUSE',
                best_in_town: 'BEST IN TOWN',
                tagline: 'Where fire meets tradition. Experience the ultimate Hibachi & Sushi experience.',
                start: 'START EXPERIENCE',
                specials: 'Weekly Specials',
                view_all: 'View All',
                experience: 'Experience Yasumi',
                live_shows: 'Live Fire Shows',
                live_shows_desc: 'Every Friday & Saturday Night',
                happy_hour: 'Sake Happy Hour',
                happy_hour_time: 'Daily 4PM - 7PM',
                happy_hour_desc: 'Buy 1, Get 1 on all Premium Sake',
            },
            home: {
                greeting: 'Hi {{name}} 👋',
                guest: 'Guest',
                title: "What's cooking today?",
                search_placeholder: 'Search your favorite food...',
                all: 'All',
                view_bag: 'View Bag',
            },
            detail: {
                add_to_cart: 'Add to Cart',
                added_to_cart: 'Added to Cart',
                added_success: '{{count}}x {{name}} added successfully!',
                prep_time: '15-20 min',
                fresh: 'Freshly Made',
            },
            categories: {
                Hibachi: 'Hibachi',
                Sushi: 'Sushi',
                Entradas: 'Appetizers',
                Bebidas: 'Drinks',
                Postres: 'Desserts',
            }
        },
    },
    es: {
        translation: {
            welcome: {
                title_yasumi: 'YASUMI',
                title_house: ' HOUSE',
                best_in_town: 'EL MEJOR DE LA CIUDAD',
                tagline: 'Donde el fuego se une con la tradición. Vive la experiencia definitiva de Hibachi & Sushi.',
                start: 'INICIAR EXPERIENCIA',
                specials: 'Especiales de la Semana',
                view_all: 'Ver Todo',
                experience: 'Vive Yasumi',
                live_shows: 'Shows de Fuego en Vivo',
                live_shows_desc: 'Todos los Viernes y Sábados por la Noche',
                happy_hour: 'Sake Happy Hour',
                happy_hour_time: 'Diariamente 4PM - 7PM',
                happy_hour_desc: 'Compra 1 y lleva 1 gratis en todo el Sake Premium',
            },
            home: {
                greeting: 'Hola {{name}} 👋',
                guest: 'Invitado',
                title: '¿Qué se cocina hoy?',
                search_placeholder: 'Busca tu comida favorita...',
                all: 'Todo',
                view_bag: 'Ver Bolsa',
            },
            detail: {
                add_to_cart: 'Agregar al Carrito',
                added_to_cart: 'Agregado al Carrito',
                added_success: '¡{{count}}x {{name}} agregado con éxito!',
                prep_time: '15-20 min',
                fresh: 'Hecho al momento',
            },
            categories: {
                Hibachi: 'Hibachi',
                Sushi: 'Sushi',
                Entradas: 'Entradas',
                Bebidas: 'Bebidas',
                Postres: 'Postres',
            }
        },
    },
};

i18n
    .use(initReactI18next)
    .init({
        resources,
        lng: 'es', // Default to Spanish as per user preference
        fallbackLng: 'en',
        interpolation: {
            escapeValue: false,
        },
    });

export default i18n;
