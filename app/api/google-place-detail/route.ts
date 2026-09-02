// import { NextRequest, NextResponse } from 'next/server';
// import axios from 'axios';

// export async function POST(req: NextRequest) {
//   try {
//     const body = await req.json().catch(() => ({}));
//     const { placeName } = body;

//     if (!placeName || typeof placeName !== 'string' || !placeName.trim()) {
//       return NextResponse.json({ error: 'Valid placeName is required' }, { status: 400 });
//     }

//     // 1. Fetch location details from Photon / Nominatim
//     const photonUrl = `https://photon.komoot.io/api/?q=${encodeURIComponent(placeName)}&limit=1`;
//     const geoRes = await axios.get(photonUrl);

//     const features = geoRes.data?.features;
//     if (!features || features.length === 0) {
//       return NextResponse.json({ error: 'Place not found' }, { status: 404 });
//     }

//     const place = features[0];
//     const [lon, lat] = place.geometry.coordinates;

//     // 2. Fetch place photo from Wikimedia Commons API
//     let photoUrl = null;
//     try {
//       const wikiUrl = `https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrsearch=${encodeURIComponent(
//         placeName
//       )}&gsrnamespace=6&ns=6&gsrlimit=1&prop=imageinfo&iiprop=url&format=json&origin=*`;

//       const wikiRes = await axios.get(wikiUrl, {
//         headers: {
//           // ADD THIS: Wikimedia requires a descriptive User-Agent
//           'User-Agent': 'AITripPlanner/1.0 (parthbansal2374@gmail.com)'
//         }
//       });

//       const pages = wikiRes.data?.query?.pages;

//       if (pages) {
//         const pageKey = Object.keys(pages)[0];
//         photoUrl = pages[pageKey]?.imageinfo?.[0]?.url || null;
//       }
//     } catch (wikiErr: any) {
//       console.warn('Wikimedia fetch skipped:', wikiErr.message);
//     }

//     // 3. Return response
//     return NextResponse.json({
//       id: place.properties.osm_id || placeName,
//       displayName: place.properties.name || placeName,
//       lat: lat,
//       lon: lon,
//       photoUrl: photoUrl
//     });

//   } catch (error: any) {
//     console.error('API Error:', error.message);
//     return NextResponse.json(
//       { error: error.message || 'Internal Server Error' },
//       { status: 500 }
//     );
//   }
// }

import { NextRequest, NextResponse } from "next/server";
import axios from "axios";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}));
    const { placeName } = body;

    if (
      !placeName ||
      typeof placeName !== "string" ||
      !placeName.trim()
    ) {
      return NextResponse.json(
        { error: "Valid placeName is required" },
        { status: 400 }
      );
    }

    // ==========================================
    // 1. Fetch location details from Photon
    // ==========================================

    const photonUrl = `https://photon.komoot.io/api/?q=${encodeURIComponent(
      placeName
    )}&limit=1`;

    const geoRes = await axios.get(photonUrl);

    const features = geoRes.data?.features;

    if (!features || features.length === 0) {
      return NextResponse.json(
        { error: "Place not found" },
        { status: 404 }
      );
    }

    const place = features[0];

    const [lon, lat] = place.geometry.coordinates;

    // ==========================================
    // 2. Fetch image from Pexels
    // ==========================================

    let photoUrl = null;

    try {
      const pexelsRes = await axios.get(
        "https://api.pexels.com/v1/search",
        {
          params: {
            query: placeName,
            per_page: 1,
            orientation: "landscape",
          },
          headers: {
            Authorization: process.env.PEXELS_ACCESS_KEY!,
          },
        }
      );

      const photo = pexelsRes.data?.photos?.[0];

      if (photo) {
        photoUrl = photo.src?.large2x || photo.src?.large || null;
      }
    } catch (pexelsError: any) {
      console.warn(
        "Pexels fetch skipped:",
        pexelsError.response?.data || pexelsError.message
      );
    }

    // ==========================================
    // 3. Return SAME response format
    // ==========================================

    return NextResponse.json({
      id: place.properties.osm_id || placeName,
      displayName: place.properties.name || placeName,
      lat: lat,
      lon: lon,
      photoUrl: photoUrl,
    });
  } catch (error: any) {
    console.error("API Error:", error.message);

    return NextResponse.json(
      {
        error: error.message || "Internal Server Error",
      },
      { status: 500 }
    );
  }
}