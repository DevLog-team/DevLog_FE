import type { Preview } from '@storybook/nextjs-vite';
import '../src/app/globals.css';

const preview: Preview = {
    parameters: {
        controls: {
            matchers: {
                color: /(background|color)$/i,
                date: /Date$/i,
            },
        },
        backgrounds: {
            default: 'light',
            values: [
                { name: 'light', value: '#ffffff' },
                { name: 'slate', value: '#f8fafc' },
                { name: 'dark', value: '#0f172a' },
            ],
        },
        layout: 'centered',
        a11y: {
            test: 'todo',
        },
        docs: {
            toc: true,
        },
    },
};

export default preview;