import { NextResponse } from "next/server";

export async function POST(req) {
    try {
        const { age, weight, height, gender, goal, dietType, mealsPerDay, activityLevel, allergies } =
            await req.json();

        if (!age || !weight || !height || !goal) {
            return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
        }

        const prompt = `
You are a professional nutritionist and health analyst. Analyze the health and nutrition needs for a college hostel student and provide a detailed plan suited for a mess/cafeteria food setting.

User Data:
- Age: ${age} years
- Gender: ${gender}
- Weight: ${weight} kg
- Height: ${height} cm
- Health Goal: ${goal}
- Diet Type: ${dietType || "No preference"}
- Meals per Day: ${mealsPerDay || 3}
- Activity Level: ${activityLevel || "Moderate"}
- Allergies/Restrictions: ${allergies || "None"}

Respond ONLY with a valid JSON object. No markdown, no backticks, no explanation outside JSON.

{
  "bmi": "22.5",
  "bmiCategory": "Normal weight",
  "dailyCalories": 2200,
  "hydration": "2.5 liters",
  "macros": {
    "protein": 110,
    "carbs": 275,
    "fat": 73
  },
  "micronutrients": [
    { "name": "Iron", "recommendation": "Include spinach and lentils daily" },
    { "name": "Calcium", "recommendation": "Have milk or curd with every meal" },
    { "name": "Vitamin D", "recommendation": "Spend 15 mins in sunlight daily" }
  ],
  "mealPlan": [
    { "meal": "Breakfast", "items": ["Poha with peanuts", "Banana", "Milk"], "calories": 450 },
    { "meal": "Lunch", "items": ["Dal rice", "Sabzi", "Curd", "Salad"], "calories": 700 },
    { "meal": "Snack", "items": ["Fruit chaat", "Green tea"], "calories": 200 },
    { "meal": "Dinner", "items": ["Roti", "Paneer curry", "Soup"], "calories": 650 }
  ],
  "healthTips": [
    "Eat slowly and chew thoroughly to improve digestion",
    "Avoid skipping breakfast as it boosts metabolism",
    "Include a rainbow of vegetables across your meals"
  ],
  "warnings": [],
  "summary": "Based on your data, you have a healthy BMI. Your goal requires a moderate approach with balanced nutrition."
}
    `;

        const geminiRes = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
            {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    contents: [{ parts: [{ text: prompt }] }],
                    generationConfig: {
                        temperature: 0.7,
                        maxOutputTokens: 2048,
                    },
                }),
            }
        );

        if (!geminiRes.ok) {
            const errText = await geminiRes.text();
            console.error("Gemini error:", errText);
            throw new Error("Gemini API failed");
        }

        const geminiData = await geminiRes.json();
        const rawText = geminiData.candidates[0].content.parts[0].text;

        const clean = rawText.replace(/```json|```/g, "").trim();
        const result = JSON.parse(clean);

        return NextResponse.json(result);
    } catch (error) {
        console.error("Health Analyzer Error:", error);
        return NextResponse.json(
            { error: "Failed to analyze. Please try again." },
            { status: 500 }
        );
    }
}