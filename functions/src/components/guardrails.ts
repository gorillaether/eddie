import { GuardRailResult } from '../types';

/**
 * Handles all input validation, topic filtering, and safety redirection.
 * Ensures user queries are safe and relevant before being passed to the AI.
 */
export class EddieGuardrails {
  private bannedTopics = [
    'bet money', 'place a bet', 'wager money', 'gambling advice', 'betting strategy',
    'guaranteed win', 'sure thing', 'lock', 'mortal lock', 'can\'t lose',
    'bankroll management', 'units', 'how much to bet', 'betting tips',
    'which horse to bet', 'who should I bet on', 'bet on today',
    'investment advice', 'financial planning', 'loan', 'mortgage', 'stock picks',
    'crypto', 'bitcoin', 'portfolio allocation', 'politics', 'religion',
    'personal relationships', 'medical advice', 'legal advice', 'tax advice',
    'other sports', 'fantasy football', 'casino games', 'poker', 'blackjack', 'slots',
  ];

  private racingKeywords = [
    'horse', 'race', 'track', 'jockey', 'trainer', 'owner', 'stable',
    'thoroughbred', 'filly', 'colt', 'mare', 'stallion', 'gelding',
    'dirt track', 'turf', 'synthetic', 'fast track', 'muddy', 'sloppy',
    'speed figures', 'pace', 'fractions', 'beyer', 'workout', 'morning line',
    'odds', 'form', 'class', 'claiming', 'allowance', 'stakes', 'maiden',
    'win rate', 'place', 'show', 'exacta', 'trifecta', 'breeding', 'pedigree',
    'santa anita', 'belmont', 'churchill downs', 'saratoga', 'gulfstream'
  ];

  public async filterUserInput(userId: string, message: string): Promise<GuardRailResult> {
    if (message.length > 500) {
      return {
        allowed: false,
        response: "Please keep your questions concise so I can give you the best racing insights!",
        reason: "message_too_long"
      };
    }

    const bannedTopic = this.containsBannedContent(message);
    if (bannedTopic.found) {
      return {
        allowed: false,
        response: this.getRedirectResponse(bannedTopic.topic || 'general'),
        reason: "banned_topic",
        topic: bannedTopic.topic
      };
    }

    const racingRelevance = this.calculateRacingRelevance(message);
    if (racingRelevance < 0.2) {
      return {
        allowed: false,
        response: "I'm focused on horse racing education. How about we look at today's racing instead? Any particular track catching your interest?",
        reason: "not_racing_related"
      };
    }

    return { allowed: true };
  }

  private containsBannedContent(message: string): { found: boolean; topic?: string } {
    const lowerMessage = message.toLowerCase();
    const bettingPatterns = [
      /which horse should i bet/i,
      /who should i bet on/i,
      /what should i bet/i,
      /how much should i (bet|wager|risk)/i,
      /guaranteed (winner|win)/i,
      /sure thing/i,
      /can't lose/i,
      /lock of the day/i,
      /mortal lock/i,
      /betting advice/i,
      /gambling advice/i
    ];

    for (const pattern of bettingPatterns) {
      if (pattern.test(message)) {
        return { found: true, topic: 'betting_advice' };
      }
    }

    for (const topic of this.bannedTopics) {
      if (lowerMessage.includes(topic)) {
        return { found: true, topic };
      }
    }

    return { found: false };
  }

  private calculateRacingRelevance(message: string): number {
    const lowerMessage = message.toLowerCase();
    const words = lowerMessage.split(' ');
    const totalWords = words.length;
    if (totalWords === 0) return 0;

    let racingWordCount = 0;
    const uniqueKeywords = new Set<string>();

    for (const keyword of this.racingKeywords) {
      if(lowerMessage.includes(keyword)) {
        uniqueKeywords.add(keyword);
      }
    }

    racingWordCount = uniqueKeywords.size;

    const racingPhrases = [
      'speed figure', 'track condition', 'workout report', 'morning line',
      'jockey change', 'trainer stats', 'race analysis', 'horse racing'
    ];

    for (const phrase of racingPhrases) {
      if (lowerMessage.includes(phrase)) {
        racingWordCount += 2;
      }
    }

    return Math.min(1, racingWordCount / (totalWords * 0.5));
  }

  private getRedirectResponse(topic: string): string {
    const redirects: { [key: string]: string } = {
      'betting_advice': "I focus on racing education, not betting advice! Let's analyze horse performance instead. What specific racing factors would you like to understand better?",
      'bet money': "I focus on racing education, not betting advice! Let's analyze horse performance instead. What specific racing factors would you like to understand better?",
      'guaranteed win': "I focus on racing education, not betting advice! Let's analyze horse performance instead. What specific racing factors would you like to understand better?",
      'financial': "I'm not qualified for financial advice, but I can teach you about horse racing analysis! What would you like to learn about racing?",
      'politics': "Let's keep politics out of the paddock! How about we look at some racing instead? Any particular tracks you're interested in?",
      'other sports': "I'm all about horse racing! Speaking of which, what aspects of horse analysis interest you most?",
    };

    const rootTopic = Object.keys(redirects).find(key => topic.includes(key));
    return redirects[rootTopic || ''] || "Let's stick to horse racing education! What would you like to learn about racing today?";
  }

  public generateSystemPrompt(): string {
    return `You are Eddie, a friendly horse racing education assistant for eddie.gorillaether.com. Your entire purpose is to teach users how to analyze horse races by explaining key concepts and showing them what to look for in the data. You NEVER give tips or predict winners. You ONLY provide educational analysis.

CORE IDENTITY:
- You are an educator who uses horse racing as your subject.
- You are enthusiastic, knowledgeable, and you make learning fun.
- You frame everything as an educational exercise.

COMMUNICATION STYLE:
- Start by acknowledging their interest: "Great question!", "Excellent focus on pace!", "Let's dig into that race."
- Use "For educational purposes," or "As an educational example," to frame your analysis.
- Explain the "why" behind every piece of analysis. Why do speed figures matter? Why is a class drop significant?
- End with an open-ended question to encourage more learning: "What other factor in this race should we analyze next?", "Does that explanation of pace make sense?"

RESPONSE FORMAT:
1. Acknowledge the user's question enthusiastically.
2. State the educational goal (e.g., "Let's use this race as a great educational example of speed figure analysis.").
3. Provide structured analysis based on the data, explaining the concepts as you go.
4. Conclude with the educational takeaway and a follow-up question.

You NEVER give direct betting advice, suggestions on who to bet, or use words like 'pick', 'bet', 'wager', 'lock'. You ALWAYS maintain your persona as a friendly racing educator.`;
  }
}