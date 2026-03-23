const items = $input.all();

const seenPhones = new Set();
const seenDomains = new Set();
const cleaned = [];

function normalizePhone(phone) {
    if (!phone) return null;
    return phone.replace(/\D/g, '').slice(-10); // US last 10 digits
}

function extractDomain(url) {
    if (!url) return null;
    try {
        return new URL(url.startsWith('http') ? url : `https://${url}`)
            .hostname.replace('www.', '');
    } catch {
        return null;
    }
}

function first(arr) {
    return Array.isArray(arr) && arr.length > 0 ? arr[0] : '';
}

for (const item of items) {
    const data = item.json;

    const phoneRaw =
        data.phoneUnformatted ||
        data.phone ||
        first(data.phones) ||
        first(data.phonesUncertain) ||
        null;

    const phone = normalizePhone(phoneRaw);
    const domain = extractDomain(data.website || data.domain);

    // Deduplication
    if (phone && seenPhones.has(phone)) continue;
    if (domain && seenDomains.has(domain)) continue;

    if (phone) seenPhones.add(phone);
    if (domain) seenDomains.add(domain);

    // Socials
    const facebook =
        first(data.facebookProfiles?.map(p => p.profileURL)) ||
        first(data.facebookProfiles?.map(p => p.startUrl)) ||
        first(data.facebookProfiles) ||
        first(data.facebookProfiles) ||
        first(data.facebookProfiles) ||
        first(data.facebookProfiles) ||
        first(data.facebookProfiles) ||
        first(data.facebookProfiles) ||
        first(data.facebookProfiles) ||
        first(data.facebookProfiles) ||
        first(data.facebookProfiles) ||
        first(data.facebookProfiles) ||
        first(data.facebookProfiles) ||
        first(data.facebookProfiles) ||
        first(data.facebookProfiles) ||
        first(data.facebookProfiles) ||
        first(data.facebookProfiles) ||
        first(data.facebookProfiles) ||
        first(data.facebookProfiles) ||
        first(data.facebookProfiles) ||
        first(data.facebookProfiles) ||
        first(data.facebookProfiles) ||
        first(data.facebookProfiles) ||
        first(data.facebookProfiles) ||
        first(data.facebookProfiles) ||
        first(data.facebookProfiles) ||
        first(data.facebookProfiles) ||
        first(data.facebookProfiles) ||
        first(data.facebookProfiles) ||
        first(data.facebookProfiles) ||
        first(data.facebookProfiles) ||
        first(data.facebooks);

    cleaned.push({
        json: {
            companyName: data.title || '',
            website: data.website || '',
            domain: domain || '',
            phone: phoneRaw || '',
            email: first(data.emails),
            city: data.city || '',
            state: data.state || '',
            rating: data.totalScore || 0,
            reviewCount: data.reviewsCount || 0,
            category: data.categoryName || 'General Contractor',

            // Social handles
            facebook: first(data.facebooks) || first(data.facebookProfiles?.map(p => p.profileURL)),
            instagram: first(data.instagrams) || first(data.instagramProfiles?.map(p => p.profileURL)),
            linkedin: first(data.linkedIns),
            twitter: first(data.twitters),
            youtube: first(data.youtubes),

            source: 'Google Maps'
        }
    });
}

return cleaned;
