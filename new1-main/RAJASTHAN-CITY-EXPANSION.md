# Rajasthan city expansion

- Added the 33 city/district-headquarters supplied by the user to `CITIES_DATA` and the Rajasthan directory metadata.
- Jaipur and Jodhpur already existed as full city records; their supplied PIN/category metadata is now applied through `RAJASTHAN_CITY_DIRECTORY` rather than creating duplicate routes.
- Rajasthan state `keyCities` now lists all 33 supplied locations.
- The location sitemap includes the 88 unique city routes currently in the app plus the existing state/location hub routes (111 URLs total in `sitemap-locations.xml`).
- PIN codes and category labels are user-supplied and have not been independently verified.
- No claim of a physical BidTender4U office outside Ahmedabad is made in the newly added city entries. No local tender-volume figures have been invented.
- Full production build has not been run because dependencies (`node_modules`) are not installed in this working copy.
