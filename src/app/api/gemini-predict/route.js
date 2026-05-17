import { NextResponse } from 'next/server';

export async function POST(request) {
  try {
    const { answers } = await request.json();

    const apiKey = process.env.GEMINI_API_KEY;
    
    if (!apiKey) {
      // Fallback if the user hasn't set the API key yet
      return NextResponse.json({ 
        error: "GEMINI_API_KEY is missing",
        fallback: true 
      }, { status: 200 });
    }

    // Format the history for the LLM
    const clueList = answers.map((a, index) => `${index + 1}. ${a.questionText} -> ${a.answer}`).join('\n');

    const prompt = `You are an expert IPL Cricket Akinator AI.
Your job is to guess the exact IPL cricket player the user is thinking of based on a series of YES/NO answers.

Here are the clues (User's Answers):
${clueList}

Analyze the clues and deduce the most likely IPL player in history.
You must respond ONLY with a valid JSON object (no markdown formatting, no code blocks, just raw JSON).

Use this EXACT JSON schema:
{
  "id": 999,
  "name": "Player Name",
  "nationality": "Indian/Australian/etc",
  "role": "Batter/Bowler/Allrounder/Wicketkeeper",
  "teams": ["Team1", "Team2"],
  "reasoning": "A brief, exciting 1-sentence explanation of why you are 100% sure this is the player based on the clues.",
  "confidence": 99
}

Ensure the output is raw JSON so it can be parsed by JSON.parse().`;

    const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: {
          temperature: 0.1, // Low temperature for factual accuracy
          responseMimeType: "application/json"
        }
      })
    });

    const data = await res.json();
    
    if (!data.candidates || data.candidates.length === 0) {
      throw new Error("Invalid Gemini response");
    }

    const aiText = data.candidates[0].content.parts[0].text;
    
    // Clean potential markdown blocks if the LLM ignores instructions
    const cleanJson = aiText.replace(/```json/g, '').replace(/```/g, '').trim();
    const predictionObj = JSON.parse(cleanJson);
    
    // Add a fallback generic image since LLMs can't fetch live image URLs reliably
    predictionObj.image = "https://bcciplayerimages.s3.ap-south-1.amazonaws.com/ipl/IPLHeadshot2024/default.png";
    predictionObj.isAIGenerated = true;

    return NextResponse.json(predictionObj);

  } catch (error) {
    console.error("Gemini API Error:", error);
    return NextResponse.json({ error: "Failed to generate AI prediction", fallback: true }, { status: 200 });
  }
}
