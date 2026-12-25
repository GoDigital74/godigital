// One-time update: results from Meta Ads Manager, added to three case studies. A line changed by hand at /studio is left alone.
export interface Change { slug: string; brand: string; from: Record<string, unknown>; set: Record<string, unknown> }

export const changes: Change[] = [
  {
    slug: "pushpanjali", brand: "Pushpanjali",
    from: { 'cardMetrics[_key=="k1"].value': "Since 1990", 'cardMetrics[_key=="k4"].value': "D2C", 'stats[_key=="k3"].stat': "More Back Than Spent" },
    set: {
      'cardMetrics[_key=="k1"].value': "5.19x", 'cardMetrics[_key=="k1"].label': "Back on Meta ad spend",
      'cardMetrics[_key=="k4"].value': "Since 1990", 'cardMetrics[_key=="k4"].label': "Family recipe",
      'stats[_key=="k3"].stat': "5.19x Back on Ad Spend", 'stats[_key=="k3"].label': "Every ₹1 of ads in this campaign came back as ₹5.19 in orders, as reported by Meta Ads Manager on 25 December 2026.",
      seoTitle: "Pushpanjali Case Study: 5.19x Back From Meta Ads",
      seoDescription: "How Go Digital’s Meta sales campaign for Pushpanjali, an amla brand since 1990, brought back ₹5.19 in orders for every ₹1 of ads. See what we did.",
    },
  },
  {
    slug: "the-family-cottage", brand: "The Family Cottage",
    from: { 'cardMetrics[_key=="k1"].value': "In-Store Reels", 'cardMetrics[_key=="k4"].value': "Ethnic Wear", 'stats[_key=="k3"].stat': "Beyond the Neighbourhood" },
    set: {
      'cardMetrics[_key=="k1"].value': "11.35 Lakh", 'cardMetrics[_key=="k1"].label': "Accounts reached on Meta",
      'cardMetrics[_key=="k4"].value': "In-Store Reels", 'cardMetrics[_key=="k4"].label': "Content style",
      'stats[_key=="k3"].stat': "11.35 Lakh Accounts Reached", 'stats[_key=="k3"].label': "With 35,791 link clicks, as reported by Meta Ads Manager up to 22 December 2026.",
      seoTitle: "The Family Cottage Case Study: 11.35 Lakh Reached on Meta",
      seoDescription: "How Go Digital’s in-store reels and Meta ads for The Family Cottage, an ethnic wear store in Rajouri Garden, Delhi, reached 11.35 lakh accounts.",
    },
  },
  {
    slug: "nooranshi", brand: "Nooranshi",
    from: { 'cardMetrics[_key=="k1"].value': "Store Launch", 'cardMetrics[_key=="k4"].value': "Occasion Wear", 'stats[_key=="k1"].stat': "Launch Campaign" },
    set: {
      'cardMetrics[_key=="k1"].value': "2.25 Lakh", 'cardMetrics[_key=="k1"].label': "Accounts reached on Meta",
      'cardMetrics[_key=="k4"].value': "Store Launch", 'cardMetrics[_key=="k4"].label': "Campaign goal",
      'stats[_key=="k1"].stat': "2.25 Lakh Accounts Reached", 'stats[_key=="k1"].label': "With 2,919 interactions, as reported by Meta Ads Manager up to 22 December 2026.",
      seoTitle: "Nooranshi Case Study: Store Launch Seen by 2.25 Lakh",
      seoDescription: "How Go Digital launched Nooranshi, a premium ethnic wear store in Rajouri Garden, Delhi, with Meta ads and Instagram, and reached 2.25 lakh accounts.",
    },
  },
];
