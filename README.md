# Find a Community Resource at the Library

A map and directory of local community services, built as a concept for Georges River Libraries customers and staff. It is a prototype only, not an official council service.

Live site: https://cwrigh13.github.io/Find-a-Community-Resource-at-the-Library/ (published from the `main` branch).

## What it does

- **Map and list.** 36 organisations shown on a Leaflet map (OpenStreetMap tiles) and in a list beside it. Organisations with no pin appear in the list only.
- **Category filter.** 20 categories, including First Nations, Health & Wellbeing, Housing & Homelessness, Legal Support, Seniors and Multicultural.
- **Interface languages.** English, Mandarin, Cantonese, Nepali, Italian and Greek. Choosing a language translates the headings, buttons and organisation descriptions. The translations have not all been checked by native speakers.
- **Contact details.** Tap to call, email, open the website or get directions (directions open Google Maps). Larger screens also show a QR code for each website.
- **Domestic Violence safety panel.** A button that leaves the site quickly, plus links to call 000 and the TIS National interpreter line.
- **Offline copy.** A service worker saves the page and its libraries. It always checks for a newer version first and uses the saved copy only when there is no connection. Map tiles are not saved.

## Limitations

- **The language buttons translate the interface; they do not filter services.** Every organisation is currently recorded as offering services in English only. Filtering by language needs real data on which services are offered in which languages.
- **Not every address has a pin.** Positions come from OpenStreetMap. Some are placed on the right street rather than the exact building. Eight entries had no reliable position and are listed without a pin: Kurranulla, the three 3Bridges entries, Kogarah Storehouse, Advance Diversity Services, Hurstville Police Station and PCYC St George.
- **Contact details were checked on 31 December 2026.** Services move and change numbers, so check them again regularly. These could not be fully confirmed on the organisation's own website: 3Bridges Burrbangana Program, Kingsgrove Community Aid Centre, Salvation Army Hurstville, Headspace Hurstville and Shopfront Arts Co-op.

## Run it locally

It is a static page with no build step. Serve the folder with any web server, for example:

```
python3 -m http.server 8000
```

then open http://localhost:8000/. (Opening `index.html` directly from disk works for the page, but the service worker needs a server.)

## Publish to GitHub Pages

GitHub Actions is not used. In the repository, go to Settings, Pages, and set the source to "Deploy from a branch", branch `main`, folder `/ (root)`.

## Files

- `index.html` - page, organisation data, filters, map and translations (inline script).
- `script.js` - QR code helper used by the inline script.
- `styles.css` - all styles, including the phone layout.
- `service-worker.js`, `manifest.json` - offline cache and install details.
- `lib/` - Leaflet 1.9.4, qrcode-generator and the Work Sans font, served locally.

## Author

Built by [Court Laszlo Wright](https://www.cwrigh13.com/).

## Licence

MIT. See [LICENSE](LICENSE). Map data © OpenStreetMap contributors.
