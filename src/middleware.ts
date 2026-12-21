// middleware.ts

import { defineMiddleware } from 'astro:middleware';

export const onRequest = defineMiddleware(
  async (context, next) => {
    const path = context.url.pathname;

    if (path.startsWith('/internal/')) {
      // const session = await getSession(context);
      const authenticated = false; // Temporary test

      if (!authenticated) {
        return context.redirect('/login');
      }
    }

    return next();
  }
);