/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{vue,js,ts,jsx,tsx}",
    ],
    safelist: [
        'client-status-0',
        'client-status-1',
        'client-status-2',
        'client-status-3',
        'client-status-4',
        'client-status-5',

        'house-status-0',
        'house-status-1',
        'house-status-2',
        'house-status-3',
        'house-status-4',

        'house-publish-status-0',
        'house-publish-status-1',
        'house-publish-status-2',
    ],
    theme: {
        extend: {},
    },
    plugins: [],
}