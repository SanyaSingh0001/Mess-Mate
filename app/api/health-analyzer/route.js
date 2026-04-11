import { NextResponse } from "next/server";

export async function POST(req) {
    try {
        const body = await req.json();
        const { age, weight, height, gender, goal, activityLevel } = body;

        // STEP 1: CALCULATIONS
        const heightInMeters = height / 100;
        const bmi = (weight / (heightInMeters * heightInMeters)).toFixed(1);

        // FIX 1: bmi from toFixed() is a STRING — compare with Number()
        let bmiCategory = "Normal weight";
        if (Number(bmi) < 18.5) bmiCategory = "Underweight";
        else if (Number(bmi) >= 25 && Number(bmi) < 30) bmiCategory = "Overweight";
        else if (Number(bmi) >= 30) bmiCategory = "Obese";

        let bmr = (10 * weight) + (6.25 * height) - (5 * age);
        // FIX 2: form sends "male" lowercase, not "Male"
        bmr = gender === "male" ? bmr + 5 : bmr - 161;

        // FIX 3: form sends "sedentary" lowercase, not "Sedentary"
        const activityMultipliers = {
            "sedentary": 1.2,
            "light": 1.375,
            "moderate": 1.55,
            "active": 1.725
        };
        const tdee = Math.round(bmr * (activityMultipliers[activityLevel] || 1.2));

        // STEP 2: STRICT PROMPT WITH EXACT JSON SCHEMA
        const prompt = `
            You are a nutrition expert for Indian college students.
            The user has:
            - BMI: ${bmi} (${bmiCategory})
            - Daily caloric need (TDEE): ${tdee} kcal
            - Goal: ${goal}
            - Diet type: ${body.dietType}
            - Meals per day: ${body.mealsPerDay}
            - Allergies: ${body.allergies || "none"}

            Return ONLY a valid JSON object with EXACTLY these fields, no extra text:
            {
                "summary": "One sentence of personalized advice based on their BMI and goal",
                "macros": {
                    "protein": <number in grams>,
                    "carbs": <number in grams>,
                    "fat": <number in grams>
                },
                "hydration": "X-Y Liters",
                "mealPlan": [
                    { "meal": "Breakfast", "items": ["item1", "item2"], "calories": <number> },
                    { "meal": "Lunch", "items": ["item1", "item2"], "calories": <number> },
                    { "meal": "Dinner", "items": ["item1", "item2"], "calories": <number> }
                ]
            }

            Rules:
            - Total mealPlan calories must add up to roughly ${tdee} kcal
            - Use only Indian hostel mess food: Dal, Roti, Sabzi, Rice, Poha, Eggs, Curd, Salad
            - Respect the diet type: ${body.dietType} (no meat if vegetarian/vegan)
            - macros must match the TDEE (protein*4 + carbs*4 + fat*9 ≈ ${tdee})
        `;

        const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${process.env.GEMINI_API_KEY}`;

        const geminiRes = await fetch(url, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                contents: [{ parts: [{ text: prompt }] }],
                generationConfig: {
                    temperature: 0.4,
                    responseMimeType: "application/json", // FIX 4: camelCase
                },
            }),
        });

        const resText = await geminiRes.text();

        if (!geminiRes.ok) {
            console.error("Gemini Error:", resText);
            return NextResponse.json({ error: "Gemini API error", details: resText }, { status: geminiRes.status });
        }

        const geminiData = JSON.parse(resText);
        const geminiResult = JSON.parse(geminiData.candidates[0].content.parts[0].text);

        // FIX 5: Merge your calculated values — Gemini won't return bmi/dailyCalories
        return NextResponse.json({
            bmi: parseFloat(bmi),
            bmiCategory,
            dailyCalories: tdee,
            ...geminiResult,
        });

    } catch (error) {
        console.error("Health Analyzer Error:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}