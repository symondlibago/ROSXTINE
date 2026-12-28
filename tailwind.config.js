import defaultTheme from 'tailwindcss/defaultTheme';

/** @type {import('tailwindcss').Config} */
export default {
    content: [
        './index.html',
        './src/**/*.{js,jsx}',
    ],

    theme: {
        extend: {
            colors: {
                // Structure, text, and anything that needs to hold its weight.
                olive: {
                    50:  '#F4F6EE',
                    100: '#E8EBDC',
                    200: '#D3DAC0',
                    300: '#B9C29A',
                    400: '#A1AC7D',
                    500: '#8A9663',
                    600: '#6E7A4F',
                    700: '#5A6340',
                    800: '#444B31',
                    900: '#313625',
                },
                // Accents and hover states only. Too light to carry body text.
                pink: {
                    50:  '#FDEBF0',
                    100: '#FBDCE5',
                    200: '#F8C8D4',
                    300: '#F2A6BA',
                    400: '#E8879F',
                    500: '#D96C87',
                    600: '#C2546F',
                },
                cream: '#FFFDFB',
                ink: {
                    DEFAULT: '#2E3326',
                    soft:    '#5A6340',
                    muted:   '#8A9663',
                },
            },

            fontFamily: {
                // Display serif — headings, prices, the shop name.
                display: ['Fraunces', 'Georgia', ...defaultTheme.fontFamily.serif],
                // Friendly rounded sans — everything else.
                sans: ['"Nunito Sans"', ...defaultTheme.fontFamily.sans],
            },

            fontSize: {
                '2xs': ['0.6875rem', { lineHeight: '1rem', letterSpacing: '0.06em' }],
            },

            borderRadius: {
                '2xl': '1rem',     // 16px
                '3xl': '1.25rem',  // 20px
                '4xl': '1.5rem',   // 24px
                '5xl': '2rem',     // 32px
            },

            boxShadow: {
                // Soft, layered, low-contrast. Nothing hard-edged.
                'soft':   '0 1px 2px rgba(46,51,38,0.04), 0 4px 12px rgba(46,51,38,0.05)',
                'lift':   '0 2px 4px rgba(46,51,38,0.04), 0 12px 28px rgba(46,51,38,0.10)',
                'bloom':  '0 4px 10px rgba(46,51,38,0.05), 0 18px 44px rgba(232,135,159,0.22)',
                'inset-hair': 'inset 0 0 0 1px rgba(46,51,38,0.06)',
            },

            transitionTimingFunction: {
                'out-soft': 'cubic-bezier(0.22, 1, 0.36, 1)',
                'in-out-soft': 'cubic-bezier(0.65, 0, 0.35, 1)',
            },

        },
    },

    plugins: [],
};
