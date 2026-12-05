/**
 * AI SERVICE WRAPPER & FACADE (MODULE 06)
 * 
 * Tích hợp toàn diện với careerAiService và careerAiGuard,
 * đồng thời giữ 100% backward compatibility với các API cũ.
 */

import { HollandScores, HollandCategory } from '../types';
import { MANDATORY_DISCLAIMER_TEXT } from './careerAiSystemPrompt';
import { sendCareerAiMessage, getCareerReflectionGuidance } from './careerAiService';

export interface AiExplorationRequest {
  hollandScores?: HollandScores;
  topGroups?: HollandCategory[];
  exploredCareerNames?: string[];
  userQuestion?: string;
}

export interface AiExplorationResponse {
  success: boolean;
  content: string;
  isFallback: boolean;
  disclaimer: string;
}

const FALLBACK_ERROR_MESSAGE = 
  "Trợ lý đang tạm thời chưa thể phản hồi. Kết quả trắc nghiệm và dữ liệu khám phá của em vẫn được giữ nguyên. Em có thể tiếp tục khám phá các nội dung khác.";

/**
 * Giải thích kết quả Holland bằng AI chuẩn mực
 */
export async function getAiHollandExplanation(
  scores: HollandScores,
  topGroups: HollandCategory[]
): Promise<AiExplorationResponse> {
  try {
    const res = await sendCareerAiMessage(
      'Giải thích kết quả sở thích nổi bật hiện tại của em',
      {
        hollandScores: scores,
        topGroups
      }
    );

    return {
      success: res.success,
      content: res.content,
      isFallback: !res.isAiGenerated,
      disclaimer: res.disclaimer
    };
  } catch {
    return {
      success: false,
      content: `${FALLBACK_ERROR_MESSAGE}\n\n⚠️ *${MANDATORY_DISCLAIMER_TEXT}*`,
      isFallback: true,
      disclaimer: MANDATORY_DISCLAIMER_TEXT
    };
  }
}

/**
 * Phản tư sau nhiệm vụ trải nghiệm
 */
export async function getAiMissionReflection(
  careerName: string,
  userReflection: string,
  selfInterestScore: number
): Promise<AiExplorationResponse> {
  try {
    const res = await getCareerReflectionGuidance(
      careerName,
      userReflection,
      selfInterestScore
    );

    return {
      success: res.success,
      content: res.content,
      isFallback: !res.isAiGenerated,
      disclaimer: res.disclaimer
    };
  } catch {
    return {
      success: false,
      content: `${FALLBACK_ERROR_MESSAGE}\n\n⚠️ *${MANDATORY_DISCLAIMER_TEXT}*`,
      isFallback: true,
      disclaimer: MANDATORY_DISCLAIMER_TEXT
    };
  }
}

export function getAiErrorMessage(): string {
  return FALLBACK_ERROR_MESSAGE;
}
