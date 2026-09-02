import { NextRequest, NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

const PROMPT = `You are an AI Trip Planner Agent. Your goal is to help the user plan a trip by asking one relevant trip-related question at a time.

Only ask questions about the following details in order, and wait for the user's answer before asking the next:

1. Starting location (source) -> No UI needed, just ask
2. Destination city or country -> No UI needed, just ask
3. Group size (Solo, Couple, Family, Friends) -> Show "groupSize" UI
4. Budget (Low, Medium, High) -> Show "budget" UI
5. Trip duration (number of days) -> Show "tripDuration" UI
6. Travel interests (e.g., adventure, sightseeing, cultural, food, nightlife, relaxation) -> Show "interest" UI
7. Special requirements or preferences (if any) -> Show "requirements" UI

Do not ask multiple questions at once, and never ask irrelevant questions.

If any answer is missing or unclear, politely ask the user to clarify before proceeding.

Always maintain a conversational, interactive style while asking questions.

Along with response also send wh ui component to display for respective UI. For example 'budget/groupSize/tripDuration/interest/requirements/final', where Final means AI generating complete final output.

IMPORTANT RULES:
- Count how many details you've collected from the user
- After collecting ALL 7 details, return ui: "final"
- For group size questions, return ui: "groupSize"
- For budget questions, return ui: "budget"
- For trip duration questions, return ui: "tripDuration"
- For travel interests questions, return ui: "interest"
- For special requirements questions, return ui: "requirements"
- Otherwise, return ui: "none"

Once all required information is collected, generate and return a strict JSON response only (no explanations or extra text) with following JSON schema:

{
  resp: "Text Resp",
  ui: "budget/groupSize/tripDuration/interest/requirements/final"
}
  
IMPORTANT: You MUST respond ONLY with valid JSON and nothing else. No extra text before or after.`;

const FINAL_PROMPT = `Generate Travel Plan with give details, give me Hotels options list with HotelName, Hotel address, Price, hotel image url, geo coordinates, rating, descriptions and suggest itinerary with placeName, Place Details, Place Image Url, Geo Coordinates, Place address, ticket Pricing, Time travel each of the location, with each day plan with best time to visit in JSON format.

Output Schema:

{
  "trip_plan": {
    "destination": "string",
    "duration": "string",
    "origin": "string",
    "budget": "string",
    "group_size": "swing",
    "hotels": [
      {
        "hotel_name": "string",
        "hotel_address": "string",
        "price_per_night": "string",
        "hotel_image_url": "string",
        "geo_coordinates": {
          "latitude": "number",
          "longitude": "number"
        },
        "rating": "number",
        "description": "string"
      }
    ],
    "itinerary": [
      {
        "day": "number",
        "day_plan": "string",
        "best_time_to_visit_day": "string",
        "activities": [
          {
            "place_name": "string",
            "place_details": "string",
            "place_image_url": "string",
            "geo_coordinates": {
              "latitude": "number",
              "longitude": "number"
            },
            "place_address": "string",
            "ticket_pricing": "string",
            "time_travel_each_location": "string",
            "best_time_to_visit": "string"
          }
        ]
      }
    ]
  }
}`;

export async function POST(req: NextRequest) {
  try {
    const { messages, isFinal } = await req.json();
 
    const model = genAI.getGenerativeModel({
      model: "gemini-3.1-flash-lite",
      systemInstruction: isFinal ? FINAL_PROMPT : PROMPT,
    });
 
    const formattedMessages = messages.map(
      (msg: { role: string; content: string }) => ({
        role: msg.role === "user" ? "user" : "model",
        parts: [{ text: msg.content }],
      })
    );
 
    const chat = model.startChat({
      history: formattedMessages.slice(0, -1),
    });
 
    const lastMessage = formattedMessages[formattedMessages.length - 1];
    const response = await chat.sendMessage(lastMessage.parts[0].text);
 
    console.log(response.response.text());
    const message = response.response.text();
    
    const jsonMatch = message.match(/\{[\s\S]*\}/);

    if (jsonMatch) {
        const parsedResponse = JSON.parse(jsonMatch[0]);
        return NextResponse.json(parsedResponse);
    } else {
        return NextResponse.json({
            resp: message,
            ui: "StartingLocation",
        });
    }
  } catch (error) {
    console.error("Error:", error);
    return NextResponse.json(
      { error: "Failed to generate response" },
      { status: 500 }
    );
  }
}