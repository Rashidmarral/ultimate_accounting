/** @type {import('tailwindcss').Config} */
module.exports = {
    prefix: 'tw-',
    content: [
        './resources/**/*.blade.php',
        './resources/**/*.js',
        './resources/**/*.vue',
        './Modules/**/Resources/views/**/*.blade.php',
        './Modules/**/Resources/assets/**/*.js',
        './app/**/*.php',
    ],
    darkMode: 'media',
    theme: {
        extend: {},
    },
    plugins: [require('daisyui')],
    daisyui: {
        prefix: 'dw-',
    },
};
