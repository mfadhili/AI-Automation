I love the ambition here—this is a sophisticated lead generation system. But I need to be direct: **this is too large for a single Zap**, and several of the integrations need verification.

Let me break down what's realistic and propose a phased approach:

## What I'll Do First

I'll search for the key apps to confirm availability on Zapier, then map out a **realistic, buildable 3-phase plan**:

**Phase 1 (Foundation):** Trigger + LinkedIn/Directory Search + Dedup + Save to Zapier Table
**Phase 2 (Enrichment):** Email lookup, scoring, and CRM sync
**Phase 3 (Intelligence):** Intent data, weekly digest, and advanced routing

Let me verify app support first:Perfect. Key findings:
- ✅ **LinkedIn, Apollo, Clearbit, HubSpot, ZeroBounce, NeverBounce** are available
- ⚠️ **Hunter.io** didn't appear (may need Webhook or API workaround)
- ⚠️ **Bombora, G2, Leadfeeder** (intent data) not directly available

---

## Realistic Phased Approach

Given complexity and the need for deduplication, scoring logic, and persistent lead storage, I recommend:

**📋 PHASE 1 (MVP — Start Here)**
- Schedule trigger (daily at 9 AM)
- Search LinkedIn for prospects matching job title + location
- Save to **Zapier Table** (central lead database with dedup built-in)
- Notify Slack when new leads added
- **Effort: ~30 mins to build**

**📋 PHASE 2 (Enrichment)**
- Add email lookup (Apollo or Clearbit)
- Add lead scoring logic (using Code by Zapier)
- Add CRM sync (HubSpot)
- **Effort: ~45 mins**

**📋 PHASE 3 (Advanced)**
- Multiple trigger options (Webhook + Form)
- Intent data via webhook
- Weekly digest email
- **Effort: ~30 mins**

---

## My Questions Before Building

1. **Primary CRM:** HubSpot, Salesforce, or Pipedrive? (This drives Phase 2)
2. **Lead criteria:** Which **job titles, industries, company sizes, locations** should I target for Phase 1?
3. **Slack channel:** Which channel for lead notifications? (I'll need explicit confirmation—not using #general)
4. **Priority owner:** Who should receive DMs for high-scoring leads?

For now, **I'll build Phase 1 with placeholder search criteria**, then you can customize. Sound good?

Would you like me to **start with Phase 1 now**, or would you prefer to answer those questions first?