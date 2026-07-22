If we use useclient above the files top it treats the page as client component

Normally all component are server components

Use Client Components when you need:

State and event handlers. E.g. onClick, onChange.
Lifecycle logic. E.g. useEffect.
Browser-only APIs. E.g. localStorage, window, Navigator.geolocation, etc.
Custom hooks.

Use Server Components when you need:

Fetch data from databases or APIs close to the source.
Use API keys, tokens, and other secrets without exposing them to the client.
Reduce the amount of JavaScript sent to the browser.
Improve the First Contentful Paint (FCP), and stream content progressively to the client.
