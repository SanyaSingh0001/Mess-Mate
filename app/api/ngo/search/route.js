import { NextResponse } from 'next/server';

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const city = searchParams.get("city") || "";
    
    if (!city) return NextResponse.json({ results: [] });

    const apiKey = process.env.GOOGLE_SEARCH_KEY;
    const cx = process.env.GOOGLE_SEARCH_CX;
    
    // Logic: Search for specific types of homes in the user's city
    const searchQuery = `(Orphanage OR "Old Age Home" OR "Shelter Home") in ${city} contact number address`;
    
    const url = `https://www.googleapis.com/customsearch/v1?key=${apiKey}&cx=${cx}&q=${encodeURIComponent(searchQuery)}`;

    const res = await fetch(url);
    const data = await res.json();

    if (!data.items) return NextResponse.json({ results: [] });

    const results = data.items.map(item => ({
      title: item.title,
      link: item.link,
      snippet: item.snippet,
      // Attempt to extract a phone number pattern from the snippet
      phone: item.snippet.match(/(\+91[\-\s]?)?[0]?[6-9]\d{9}/g)?.[0] || null 
    }));

    return NextResponse.json({ results });
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch homes" }, { status: 500 });
  }
}