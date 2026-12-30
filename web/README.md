# Comfura website

All products, prices, contacts and pictures are **samples**.

## Run
    npm install
    npm run dev       # while editing, http://localhost:3000
    npm run build     # creates out/
    npm run preview   # serves out/ at http://localhost:4173

## Run the shop
    npm run build && npm start   # website http://localhost:4173, admin http://localhost:4180
Orders and waiting reviews are saved in `.data/` (private, not published). Online hosting needs a hosted version of this backend.

## Add or change a chair
    npm run admin     # http://localhost:4180
Manage chairs, categories and reviews, then press **Publish**. It runs on this computer only.
API: GET `/api/{products,categories,reviews}`; POST `/api/{save,delete,category-save,category-delete,review-add,review-delete,publish}`.
Data is in `src/data/products.json`, photos in `public/img/`.

## Before launch
In `src/lib/config.ts` set the real WhatsApp number, phone, email and domain, then `indexable: true`.
Also remove the "Sample" labels and replace `public/og.png`.

Nothing is deployed.
