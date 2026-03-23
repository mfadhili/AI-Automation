apify input

```json
{
  "includeWebResults": false,
  "language": "en",
  "locationQuery": "United States",
  "maxCrawledPlacesPerSearch": 120,
  "maxImages": 0,
  "maximumLeadsEnrichmentRecords": 0,
  "scrapeContacts": false,
  "scrapeDirectories": false,
  "scrapeImageAuthors": false,
  "scrapePlaceDetailPage": true,
  "scrapeReviewsPersonalData": false,
  "scrapeSocialMediaProfiles": {
    "facebooks": false,
    "instagrams": false,
    "tiktoks": false,
    "twitters": false,
    "youtubes": false
  },
  "scrapeTableReservationProvider": false,
  "searchStringsArray": [
    "general contractor New York",
    "general contractor Texas",
    "general contractor California",
    "commercial general contractor Florida",
    "residential general contractor Illinois"
  ],
  "skipClosedPlaces": true,
  "searchMatching": "all",
  "placeMinimumStars": "",
  "website": "allPlaces",
  "maxQuestions": 0,
  "maxReviews": 0,
  "reviewsSort": "newest",
  "reviewsFilterString": "",
  "reviewsOrigin": "all",
  "allPlacesNoSearchAction": ""
}
```

with social media
```json
{
  "includeWebResults": false,
  "language": "en",
  "locationQuery": "United States",
  "maxCrawledPlacesPerSearch": 5,
  "maxImages": 0,
  "maximumLeadsEnrichmentRecords": 0,
  "scrapeContacts": false,
  "scrapeDirectories": false,
  "scrapeImageAuthors": false,
  "scrapePlaceDetailPage": true,
  "scrapeReviewsPersonalData": false,
  "scrapeSocialMediaProfiles": {
    "facebooks": true,
    "instagrams": true,
    "tiktoks": false,
    "twitters": false,
    "youtubes": false
  },
  "scrapeTableReservationProvider": false,
  "searchStringsArray": [
    "general contractor New York",
    "general contractor Texas",
    "general contractor California",
    "commercial general contractor Florida",
    "residential general contractor Illinois"
  ],
  "skipClosedPlaces": true,
  "searchMatching": "all",
  "placeMinimumStars": "",
  "website": "allPlaces",
  "maxQuestions": 0,
  "maxReviews": 0,
  "reviewsSort": "newest",
  "reviewsFilterString": "",
  "reviewsOrigin": "all",
  "allPlacesNoSearchAction": ""
}
```


Apify API Token

apify_api_e6eq8rQSSjs0zV94obQuWoknsqfqkS317cmL


Apify API structure

```shell
# Set API token
API_TOKEN=<YOUR_API_TOKEN>

# Prepare Actor input
cat > input.json << 'EOF'
{
  "searchStringsArray": [
    "restaurant"
  ],
  "locationQuery": "New York, USA",
  "maxCrawledPlacesPerSearch": 50,
  "language": "en",
  "scrapeSocialMediaProfiles": {
    "facebooks": false,
    "instagrams": false,
    "youtubes": false,
    "tiktoks": false,
    "twitters": false
  },
  "maximumLeadsEnrichmentRecords": 0,
  "maxImages": 0
}
EOF

# Run the Actor using an HTTP API
# See the full API reference at https://docs.apify.com/api/v2
curl "https://api.apify.com/v2/acts/compass~crawler-google-places/runs?token=$API_TOKEN" \
  -X POST \
  -d @input.json \
  -H 'Content-Type: application/json'
  
```

