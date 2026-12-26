# Offline Shop (React Native)

A marketplace app for local shops, in Arabic and English. Shoppers browse products and follow shops. Shop owners add their own products. I built it in 2023 while studying at the German University in Cairo.

It is the second version of the app. The first one is a [native Android app in Java](https://github.com/ramezlahzy/Offline_Shop).

## Features

**Shoppers**
- Home feed with categories, best sales, and filters for price, size and color
- Product pages, with likes and photo download
- Shop pages, with follow and a link to the shop's location in Google Maps
- Sign-in with a code sent to the phone

**Shop owners**
- Sign-up in four steps, with the location picked on a map
- Add products with photos, category, sizes, colors and sale price

## Built with

React Native 0.71 and Expo 48, Firebase (Authentication, Firestore, Storage), Google Maps and Places, Reanimated, Google Mobile Ads.

About 7,300 lines of JavaScript in 44 files.

## Where to look

| Folder | What is in it |
|---|---|
| `Pages/` | Screens, and shared parts in `Pages/components` |
| `BackEnd/Gets.js` | Firestore reads and writes |
| `assets/words.js` | Arabic and English texts |
| `config.example.js` | The settings the app needs |

## Run it

1. Create a Firebase project with phone sign-in, Firestore and Storage.
2. Copy `config.example.js` to `config.js` and fill it in. Put `google-services.json` in the main folder.
3. Put your Google Maps key and AdMob app ID in `app.json`.
4. Run `npm ci --legacy-peer-deps`, then `npx expo run:android`.

## Status

Not maintained. This is a cleaned copy of the private repository: keys, test code and commented-out code are removed.
