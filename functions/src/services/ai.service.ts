import { VertexAI } from '@google-cloud/vertexai';
import * as logger from 'firebase-functions/logger';
import { aiconfig } from '../config';
// --- THIS LINE IS THE FIX ---
import { ModelWeights, MockRace, TieredAnalysis } from '../types';
import { SpeedAgent, PaceAgent, ClassAgent, FormCycleAgent, TrainerIntentAgent, TripBiasAgent, SynthesisAgent } from '../components/agents';
import { getRealRacingData } from './data.service';

export async function callGeminiAI(
    prompt: string,
    systemPrompt: string,
    modelWeights: ModelWeights
): Promise<{ response: string; agentAnalysisUsed: boolean; }> {

  let agentAnalysisUsed = false;
  if (aiconfig.useMock) {
    logger.info('Using Mock AI Response');
    return { response: "This is a mock response. The Interaction Model is active.", agentAnalysisUsed: false };
  }

  try {
    logger.info('Making a real Gemini API call...');
    const racingData = await getRealRacingData(prompt);
    let context = "No specific live racing data was requested or found for this query. Provide a general, educational response about horse racing analysis based on the user's query.";

    if (racingData && racingData.races && racingData.races.length > 0) {
      const featureRace = racingData.races.reduce((p: MockRace, c: MockRace) => (p.classValue > c.classValue ? p : c));
      
      if (featureRace && featureRace.horses) {
        agentAnalysisUsed = true;
        
        const paceResult = PaceAgent.analyze(featureRace.horses);
        const pillarAnalyses = {
          Speed: SpeedAgent.analyze(featureRace.horses, featureRace.racePar || 80),
          Pace: paceResult.analyses,
          Class: ClassAgent.analyze(featureRace.horses, featureRace.classValue),
          Form: FormCycleAgent.analyze(featureRace.horses),
          Trainer: TrainerIntentAgent.analyze(featureRace.horses),
          Trip: TripBiasAgent.analyze(featureRace.horses),
        };

        const tieredAnalyses: TieredAnalysis[] = SynthesisAgent.analyze(
            pillarAnalyses, 
            modelWeights, 
            featureRace.horses,
            paceResult.projection
        );

        context = `
--- RELEVANT RACING DATA FOR TODAY ---
- Race: ${featureRace.raceName} (Race #${featureRace.raceNumber}) at ${featureRace.trackName}
- Conditions: ${JSON.stringify(racingData.conditions)}
- Pace Projection: ${paceResult.projection}

--- EDUCATIONAL ANALYSIS ---
The user has built a custom analytical model with weights: ${JSON.stringify(modelWeights)}.
Here is the tiered analysis produced by their model, including special interaction factors:
${JSON.stringify(tieredAnalyses, null, 2)}

Your task:
1. Acknowledge the user's model.
2. Explain the tiered results, paying SPECIAL attention to any horse with an "interactions" array.
3. If a horse has an interaction (e.g., "Lone Speed Advantage"), explain what that means in the context of this race. This is the most important part of your analysis.
4. Continue to compare the model's output to the public odds for educational purposes.
--- END OF DATA & INSTRUCTIONS ---
`;
      }
    }

    const vertexAI = new VertexAI({ project: aiconfig.project, location: aiconfig.location });
    const generativeModel = vertexAI.getGenerativeModel({ model: aiconfig.model });
    const fullPrompt = `${systemPrompt}\n\n${context}\n\nUser Query: ${prompt}`;
    const result = await generativeModel.generateContent(fullPrompt);
    const response = result.response;
    const responseText = response.candidates?.[0]?.content?.parts?.[0]?.text || "Sorry, I couldn't generate a response.";

    logger.info('Successfully received response from Gemini', { length: responseText.length });
    return { response: responseText, agentAnalysisUsed };

  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    logger.error('Detailed Vertex AI error:', { message: errorMessage, originalError: error });
    return { response: "I'm having trouble connecting to my core AI brain right now.", agentAnalysisUsed: false };
  }
}