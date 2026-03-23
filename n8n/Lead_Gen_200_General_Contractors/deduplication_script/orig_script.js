const items = $input.all();

// Deduplicate by phone number and normalize data
const seen = new Set();
const cleaned = [];

for (const item of items) {
    const data = item.json;

    // Skip if no phone or already seen
    const phone = data.phone || data.phoneNumber || '';
    if (!phone || seen.has(phone)) continue;

    seen.add(phone);

    // Normalize data structure
    cleaned.push({
        json: {
            companyName: data.title || data.name || '',
            phone: phone,
            website: data.website || data.url || '',
            address: data.address || '',
            city: data.city || '',
            state: data.state || '',
            rating: data.rating || 0,
            reviewCount: data.reviewsCount || data.reviews || 0,
            category: data.categoryName || 'General Contractor'
        }
    });
}

return cleaned;