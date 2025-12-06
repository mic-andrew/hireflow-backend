import openAIClient from "../clients/OpenAIClient";
import logger from "../utils/logger";

interface SkillSuggestion {
  skills: string[];
}

const suggestSkillsForRole = async (
  currentRole: string,
): Promise<SkillSuggestion> => {
  logger.info(`Suggesting skills for role: ${currentRole}`);

  const systemPrompt = `You are an expert career advisor and skills analyst. Your task is to suggest relevant, in-demand skills for a specific job role.

IMPORTANT INSTRUCTIONS:
- Return EXACTLY 12-15 relevant skills for the given role
- Include a mix of: technical skills, soft skills, and tools/technologies
- Focus on current industry standards and in-demand skills
- Be specific and practical
- Return ONLY a JSON object with a "skills" array
- No explanations, no markdown, just the JSON

Example format:
{"skills": ["Skill 1", "Skill 2", "Skill 3", ...]}`;

  const userPrompt = `Job Role: ${currentRole}

Generate a JSON object with 12-15 relevant skills for this role.`;

  const response = await openAIClient.client.chat.completions.create({
    model: openAIClient["model"],
    temperature: 0.7,
    messages: [
      { role: "system", content: systemPrompt },
      { role: "user", content: userPrompt },
    ],
    response_format: { type: "json_object" },
  });

  const completion = response.choices[0]?.message?.content?.trim();

  if (!completion) {
    throw new Error("Empty response from OpenAI");
  }

  try {
    const parsed = JSON.parse(completion);
    return { skills: parsed.skills || [] };
  } catch (error) {
    logger.error("Failed to parse OpenAI response:", error);
    throw new Error("Invalid response format from OpenAI");
  }
};

export { suggestSkillsForRole };
