const API_KEY = import.meta.env.VITE_OPENROUTER_API_KEY;

export async function fileToGenerativePart(file) {
  const base64EncodedDataPromise = new Promise((resolve) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve(reader.result.split(',')[1]);
    reader.readAsDataURL(file);
  });
  return await base64EncodedDataPromise;
}

export async function analyzeMenuImage(imageFile, targetStats) {
  if (!API_KEY) {
    throw new Error("Missing VITE_OPENROUTER_API_KEY in .env.local file");
  }

  const base64Image = await fileToGenerativePart(imageFile);
  const mimeType = imageFile.type || "image/jpeg";
  
  const prompt = `
    You are an expert nutritionist. I have attached an image of a weekly food menu or cafeteria schedule.
    Below are my daily target macronutrients:
    - Calories: ${targetStats.dailyCalories} kcal
    - Protein: ${targetStats.macros.protein}g
    - Fat: ${targetStats.macros.fat}g
    - Carbs: ${targetStats.macros.carbs}g

    Your task:
    1. Read the menu from the image.
    2. Build a customized 7-day meal plan (Monday to Sunday) using the items from the menu.
    3. Calculate estimated calories and macros for the items.
    4. If the food on the menu is insufficient to meet my daily targets, ADVISE SUPPLEMENTARY FOODS (like protein shakes, nuts, specific snacks) that I should add to my daily diet to reach the goal.

    Return the result STRICTLY as a JSON object (no markdown, no code blocks, just raw JSON).
    The JSON structure MUST perfectly match the following schema:
    {
      "weeklyPlan": [
        {
          "day": "Monday",
          "meals": [
             { "type": "Breakfast", "food": "Menu Item 1", "estimatedCalories": 300, "isFromMenu": true },
             { "type": "Lunch", "food": "Menu Item 2", "estimatedCalories": 500, "isFromMenu": true }
          ],
          "supplementarySuggestions": [
             { "food": "2 Scoops Whey Protein", "reason": "To meet protein target", "estimatedCalories": 240, "estimatedProtein": 48 }
          ],
          "totalEstimatedCalories": 2200,
          "targetHit": true
        }
      ]
    }
  `;

  const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${API_KEY}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      model: "google/gemma-3-27b-it:free",
      temperature: 0.1,
      messages: [
        {
          role: "user",
          content: [
            { type: "text", text: prompt },
            { 
              type: "image_url", 
              image_url: { url: `data:${mimeType};base64,${base64Image}` } 
            }
          ]
        }
      ]
    })
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    console.error("OpenRouter API Error:", response.status, errorData);
    throw new Error(errorData.error?.message || "Failed to analyze image with API");
  }

  const result = await response.json();
  let text = result.choices[0].message.content;

  text = text.replace(/```json/g, '').replace(/```/g, '').trim();

  try {
    return JSON.parse(text);
  } catch (e) {
    console.error("Failed to parse API output:", text);
    throw new Error("AI returned malformed data. Please try again.");
  }
}
