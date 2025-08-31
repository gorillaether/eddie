// functions/src/index.ts - Eddie's "Full Brain" v6.3 (Build-Fixed)

import { setGlobalOptions } from "firebase-functions";
import { onCall, onRequest } from "firebase-functions/v2/https";
import { onSchedule } from "firebase-functions/v2/scheduler";
import * as logger from "firebase-functions/logger";
import { Request, Response } from "express";
import { db } from './firebase';
import { ModelWeights } from './types';
import { EddieGuardrails } from './components/guardrails';
import { callGeminiAI } from './services/ai.service';
import { runRaceGeneration } from './services/data.service';

setGlobalOptions({ maxInstances: 10 });

const defaultModelWeights: ModelWeights = {
  speed: 0.30, pace: 0.20, class: 0.15, form: 0.15, trainer: 0.10, trip: 0.10,
};

function detectTopic(message: string): string {
  const lowerMessage = message.toLowerCase();
  if (lowerMessage.includes('speed figure') || lowerMessage.includes('beyer')) return 'speed_figures';
  if (lowerMessage.includes('pace') || lowerMessage.includes('early speed')) return 'pace_analysis';
  if (lowerMessage.includes('class') || lowerMessage.includes('allowance') || lowerMessage.includes('claiming')) return 'class_analysis';
  if (lowerMessage.includes('form') || lowerMessage.includes('layoff')) return 'form_cycle';
  if (lowerMessage.includes('trainer') || lowerMessage.includes('jockey') || lowerMessage.includes('workout')) return 'trainer_intent';
  if (lowerMessage.includes('trip') || lowerMessage.includes('bias') || lowerMessage.includes('track condition')) return 'trip_bias';
  if (lowerMessage.includes('bet') || lowerMessage.includes('pick') || lowerMessage.includes('wager')) return 'guardrails_test';
  return 'general_racing';
}

function countEducationalKeywords(response: string): number {
  const keywords = ['educational', 'example', 'analysis', 'understand', 'learn', 'concept', 'factor', 'consider', 'important', 'takeaway'];
  return keywords.filter(keyword => response.toLowerCase().includes(keyword)).length;
}

export const chatWithEddie = onCall<{ message: string; modelWeights?: ModelWeights }, Promise<{ success: boolean; response: string; reason?: string }>>(
  { cors: true, region: 'us-central1' },
  async (request) => {
    const guardrails = new EddieGuardrails();
    const { message, modelWeights } = request.data;
    const userId = request.auth?.uid || 'anonymous';
    const activeModelWeights = modelWeights || defaultModelWeights;
    try {
      const guardResult = await guardrails.filterUserInput(userId, message);
      logger.info('Guardrails result:', { ...guardResult, message: message.substring(0, 100) });

      if (!guardResult.allowed) {
        logger.warn('Message blocked by guardrails', { userId, reason: guardResult.reason });
        return { success: true, response: guardResult.response!, reason: guardResult.reason };
      }

      const systemPrompt = guardrails.generateSystemPrompt();
      const { response: eddieResponse, agentAnalysisUsed } = await callGeminiAI(
        message,
        systemPrompt,
        activeModelWeights
      );

      await db.collection('eddieTrainingData').add({
        userId, userQuery: message, eddieResponse, timestamp: new Date(),
        modelUsed: activeModelWeights, agentAnalysisUsed, responseQuality: null,
        topicCategory: detectTopic(message), sessionId: userId + '_' + Date.now(),
        responseLength: eddieResponse.length,
        containedFollowUpQuestion: eddieResponse.includes('?'),
        containedEducationalKeywords: countEducationalKeywords(eddieResponse),
        guardrailsTriggered: !guardResult.allowed
      });

      return { success: true, response: eddieResponse };
    } catch (error) {
      logger.error('Error in chatWithEddie handler', { error: String(error) });
      return { success: false, response: `I seem to have a momentary glitch. (Error: processing_error)`, reason: 'processing_error' };
    }
  }
);

export const triggerMorningRaces = onRequest({ region: 'us-central1' }, async (req: Request, res: Response) => {
  logger.info('Manually triggering morning race generation...');
  try {
    await runRaceGeneration();
    res.json({ success: true, message: `Successfully generated and stored today's races and conditions.` });
  } catch (error) {
    logger.error('Manual trigger failed:', error);
    res.status(500).json({ success: false, error: 'Failed to generate races.' });
  }
});

export const getMorningRaces = onSchedule({ schedule: 'every day 06:00', timeZone: 'America/New_York', region: 'us-central1' }, async () => {
  logger.info("Scheduled morning race generation running...");
  return await runRaceGeneration();
});

export const eddieHealthCheck = onRequest((req: Request, res: Response) => {
  logger.info("Eddie health check requested");
  res.status(200).json({
    status: "Eddie is ready with Full Brain Analysis!",
    timestamp: new Date().toISOString(),
    // Change the version number below
    version: "6.4.0-Cache-Bust" 
  });
});