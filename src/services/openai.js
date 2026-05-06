const PROVIDERS = {
  openai: {
    url: "https://api.openai.com/v1/chat/completions",
    model: "gpt-3.5-turbo",
  },
  grok: {
    url: "https://api.x.ai/v1/chat/completions",
    model: "grok-2",
  },
};

function buildSystemPrompt(products) {
  const catalog = products.map((p) => ({
    id: p.id, name: p.name, brand: p.brand, category: p.category,
    price: p.price, rating: p.rating, features: p.features,
  }));
  return `You are an expert product recommendation assistant. You help users find products from a catalog.

Catalog:
${JSON.stringify(catalog, null, 2)}

INSTRUCTIONS:
1. Analyze the user's request — consider budget, category, features, brand, use case.
2. Recommend ONLY products that genuinely match. Do NOT recommend products outside the stated budget.
3. Recommend 1–4 products maximum. Quality over quantity.
4. Explain WHY each product fits in 1–2 sentences.
5. If nothing fits well, say so honestly.

RESPOND ONLY with valid JSON (no markdown):
{
  "recommendations": [{ "id": <number>, "reason": "<reason>" }],
  "summary": "<1–2 sentence overall summary>"
}`;
}

export async function getRecommendations(userQuery, products, apiKey, provider = "openai") {
  const { url, model } = PROVIDERS[provider] || PROVIDERS.openai;

  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model,
      messages: [
        { role: "system", content: buildSystemPrompt(products) },
        { role: "user", content: userQuery },
      ],
      temperature: 0.5,
      max_tokens: 700,
    }),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    const providerName = provider === "grok" ? "Grok" : "OpenAI";
    throw new Error(error?.error?.message || `${providerName} API error: ${response.status}`);
  }

  const data = await response.json();
  const content = data.choices?.[0]?.message?.content;
  if (!content) throw new Error("No response from AI model.");

  try {
    const parsed = JSON.parse(content);
    return {
      recommendations: parsed.recommendations || [],
      summary: parsed.summary || "Here are my recommendations based on your preferences.",
    };
  } catch {
    return { recommendations: [], summary: content };
  }
}

export async function testApiKey(apiKey, provider = "openai") {
  const { url, model } = PROVIDERS[provider] || PROVIDERS.openai;
  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model,
      messages: [{ role: "user", content: "Hi" }],
      max_tokens: 5,
    }),
  });
  return response;
}

function extractMaxPrice(query) {
  const patterns = [
    /(?:under|below|less\s+than|max|within|budget(?:\s+of)?)\s*\$?\s*(\d[\d,]*)/i,
    /\$\s*(\d[\d,]*)\s*(?:or\s+less|max|maximum|budget)/i,
    /(\d[\d,]*)\s*dollars?\s*(?:or\s+less|max|budget)/i,
  ];
  for (const p of patterns) {
    const m = query.match(p);
    if (m) return parseInt(m[1].replace(/,/g, ""), 10);
  }
  return null;
}

function extractMinPrice(query) {
  const m = query.match(/(?:above|more\s+than|at\s+least|over)\s*\$?\s*(\d[\d,]*)/i);
  return m ? parseInt(m[1].replace(/,/g, ""), 10) : null;
}

function detectCategories(query) {
  const q = query.toLowerCase();
  const map = {
    phone:      ["phone", "smartphone", "mobile", "iphone", "android", "calling", "call"],
    laptop:     ["laptop", "notebook", "computer", "macbook", "gaming laptop", "coding", "programming", "work laptop"],
    headphones: ["headphone", "earphone", "earbuds", "earbud", "headset", "audio", "music player", "anc", "noise cancel"],
    smartwatch: ["watch", "smartwatch", "fitness tracker", "wearable", "fitbit", "apple watch"],
    tablet:     ["tablet", "ipad", "e-reader", "drawing pad", "note-taking"],
    camera:     ["camera", "dslr", "mirrorless", "photography", "photo", "vlog", "videography", "shoot"],
  };
  const found = [];
  for (const [cat, kws] of Object.entries(map)) {
    if (kws.some((kw) => q.includes(kw))) found.push(cat);
  }
  return found;
}

function detectBrands(query) {
  const q = query.toLowerCase();
  const brands = ["apple", "samsung", "google", "sony", "bose", "jbl", "lenovo", "asus", "acer", "canon", "fitbit", "amazon", "oneplus"];
  return brands.filter((b) => q.includes(b));
}

function scoreProducts(query, products) {
  const q = query.toLowerCase();
  const maxPrice   = extractMaxPrice(q);
  const minPrice   = extractMinPrice(q);
  const categories = detectCategories(q);
  const brandPrefs = detectBrands(q);
  const stopWords  = new Set(["want", "need", "good", "best", "great", "nice", "some", "with", "have", "that", "just", "very", "looking", "find", "give", "show", "under", "below", "above", "less", "more", "than", "budget", "cheap", "affordable", "expensive", "around", "about", "like", "please", "also", "for"]);
  const featureKws = q.split(/\W+/).filter((w) => w.length > 3 && !stopWords.has(w));

  return products
    .map((p) => {
      let score = 0;
      const reasons = [];
      const featText = [...p.features.map((f) => f.toLowerCase()), p.description.toLowerCase(), p.name.toLowerCase()].join(" ");

      if (maxPrice !== null && p.price > maxPrice) return { product: p, score: -999, reason: "" };
      if (minPrice !== null && p.price < minPrice) score -= 15;

      if (categories.length === 0) {
        score += 0;
      } else if (categories.includes(p.category)) {
        score += 20;
        reasons.push(`matches your ${p.category} search`);
      } else {
        score -= 25;
      }

      if (brandPrefs.length > 0) {
        if (brandPrefs.includes(p.brand.toLowerCase())) {
          score += 10;
          reasons.push(`preferred brand (${p.brand})`);
        } else {
          score -= 5;
        }
      }

      let kwHits = 0;
      for (const kw of featureKws) {
        if (featText.includes(kw)) { score += 3; kwHits++; }
      }
      if (kwHits > 0) reasons.push(`has ${kwHits} matching feature${kwHits > 1 ? "s" : ""}`);

      if (maxPrice !== null) {
        const headroom = maxPrice - p.price;
        if (headroom >= 0) {
          score += Math.min(8, Math.floor(headroom / maxPrice * 10));
          reasons.push(`priced at $${p.price}, within your $${maxPrice} budget`);
        }
      }

      score += (p.rating - 3) * 2;

      if (q.includes("gaming")) {
        if (featText.includes("gaming") || featText.includes("rtx") || p.name.toLowerCase().includes("rog") || p.name.toLowerCase().includes("strix")) {
          score += 8;
          reasons.push("designed for gaming");
        }
      }

      if (/\b(affordable|cheap|budget|low.?price)\b/.test(q)) {
        score += Math.max(0, 10 - Math.floor(p.price / 150));
      }

      return { product: p, score, reason: reasons.slice(0, 2).join("; ") };
    })
    .filter((r) => r.score > -50)
    .sort((a, b) => b.score - a.score);
}

export async function getMockRecommendations(userQuery, products) {
  await new Promise((r) => setTimeout(r, 1400));

  const scored   = scoreProducts(userQuery, products);
  const eligible = scored.filter((r) => r.score > 0);

  if (eligible.length === 0) {
    const relaxed = scored.filter((r) => r.score > -10).slice(0, 2);
    if (relaxed.length === 0) {
      return {
        recommendations: [],
        summary: "I couldn't find a product that clearly matches your description. Try rephrasing — mention a category (phone, laptop, etc.) or a budget.",
      };
    }
    return {
      recommendations: relaxed.map(({ product }) => ({
        id: product.id,
        reason: `The ${product.name} (${product.brand}, $${product.price}) may be worth considering, though it doesn't perfectly match all criteria.`,
      })),
      summary: "I found a couple of close options, though they may not match every requirement. Consider refining your search.",
    };
  }

  const top        = eligible.slice(0, 4);
  const maxPrice   = extractMaxPrice(userQuery.toLowerCase());
  const categories = detectCategories(userQuery.toLowerCase());

  const recommendations = top.map(({ product, reason }) => {
    const budgetNote       = maxPrice ? ` at $${product.price} (within your $${maxPrice} budget)` : ` at $${product.price}`;
    const featureHighlight = product.features.slice(0, 2).join(" and ");
    return {
      id: product.id,
      reason: `The ${product.name} by ${product.brand} is a strong pick${budgetNote}. It offers ${featureHighlight}, and holds a solid ${product.rating}★ rating${reason ? ` — ${reason}` : ""}.`,
    };
  });

  const catLabel    = categories.length > 0 ? categories.join("/") : "product";
  const budgetLabel = maxPrice ? ` under $${maxPrice}` : "";
  const summary     = `Here ${recommendations.length === 1 ? "is" : "are"} my top ${recommendations.length} ${catLabel} recommendation${recommendations.length > 1 ? "s" : ""}${budgetLabel}, ranked by best overall fit. ${recommendations.length < 3 ? "Only a few products clearly matched your criteria." : ""}`.trim();

  return {
    recommendations,
    summary: summary + " (Demo Mode — add an API key for smarter AI recommendations.)",
  };
}
