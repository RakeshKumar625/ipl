import { NextResponse } from 'next/server';
import { AkinatorEngine, questions } from '@/engine/akinator';

export async function POST(request) {
  try {
    const body = await request.json();
    const { answers = [], eliminatedPlayers = [] } = body;

    // Initialize a fresh engine instance
    const engine = new AkinatorEngine();

    // Replay all past answers to reconstruct the exact state
    for (const item of answers) {
      engine.answerQuestion(item.questionId, item.answer);
    }

    // Apply any manual eliminations (when user says "No, keep going")
    for (const playerId of eliminatedPlayers) {
      engine.eliminatePrediction(playerId);
    }

    // Get the current state
    const topPrediction = engine.getTopPrediction();
    let currentConf = 0;
    if (topPrediction) {
      currentConf = parseFloat((topPrediction.probability * 100).toFixed(1));
    }

    const nextQuestion = engine.getBestQuestion();
    const activeCandidates = engine.candidates.filter(c => c.probability > 0.05).length;
    const totalCandidates = engine.candidates.filter(c => c.probability > 0).length;

    return NextResponse.json({
      nextQuestion,
      topPrediction,
      confidence: currentConf,
      candidatesCount: activeCandidates,
      totalActive: totalCandidates
    });
  } catch (error) {
    console.error("API Error:", error);
    return NextResponse.json({ error: "Failed to process engine request" }, { status: 500 });
  }
}
