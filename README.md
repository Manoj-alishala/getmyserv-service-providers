# LocalList

A small directory for finding home service providers. All ten profiles, rates and ratings are sample data.

## Project layout

- **frontend/** contains the React page, styles, illustration and Vite configuration.
- **backend/** contains the Node server and ten sample providers.
- **database/** contains the SQL exercise.
- **testing/** contains the manual cases, bug report and Postman collection.

## Run locally

Use Node.js 24 and npm. Open a terminal in this folder and run

```sh
npm install
npm run api
```

Leave it running. In a second terminal in the same folder, run

```sh
npm run dev
```

Open the local address printed by Vite. Run `npm run build` to check the production build.

## How it works

The Node server reads backend/providers.json and returns the list at GET http://127.0.0.1:3000/api/providers. Vite forwards requests starting with /api to the server.

React loads the list once. For ten records, filtering in the browser keeps typing fast and avoids a request on every keystroke. The category must match exactly. The search box checks for part of a name, city, service or category. Clearing both filters restores the full list.

The separate SQL exercise assumes a table called providers with one row per provider and a city column. Running database/city-count.sql on the sample cities gives Hyderabad 3, Warangal 3, Bengaluru 2 and Pune 2.

## Testing

See testing/TESTING.md for the five cases and bug report. Import testing/providers.postman_collection.json into Postman and send the GET request while the API is running. The tests check the status and record count.

## AI use

I used ChatGPT to help with coding, testing, debugging and documentation.

