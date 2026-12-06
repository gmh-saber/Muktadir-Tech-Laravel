import { createInertiaApp } from '@inertiajs/react';
import createServer from '@inertiajs/react/server';
import ReactDOMServer from 'react-dom/server';

const pages = import.meta.glob('./Pages/**/*.jsx');

createServer((page) =>
    createInertiaApp({
        page,
        render: ReactDOMServer.renderToString,
        title: (title) => {
            const siteName = page?.props?.app?.name || 'Shop';
            const cleanTitle = (title || '').trim();
            if (!cleanTitle || cleanTitle.toLowerCase() === 'home') {
                return siteName;
            }
            return `${cleanTitle} — ${siteName}`;
        },
        resolve: (name) => {
            const loader = pages[`./Pages/${name}.jsx`];
            if (!loader) {
                throw new Error(`Inertia SSR page not found: ./Pages/${name}.jsx`);
            }
            return loader();
        },
        setup: ({ App, props }) => <App {...props} />,
    }),
);
