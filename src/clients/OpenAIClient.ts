import IUser from "../types/userType";
import logger from "@utils/logger";
import { resumeSystemPrompt, resumeUserPrompt } from "@utils/prompts";
import OpenAI from "openai";
import type { ChatCompletionCreateParamsNonStreaming } from "openai/resources/chat/completions";

export class OpenAIClient {
  private client: OpenAI;
  private model: string;
  private temperature: number;

  constructor() {
    this.client = new OpenAI();
    this.model = process.env.OPENAI_MODEL || "gpt-4o-mini";
    this.temperature = 0.6;
  }

  async generateResume(
    jobDescription: string,
    userProfile: IUser,
  ): Promise<string> {
    logger.info(`Generating resume for job description: ${jobDescription}`);

    const systemPrompt = resumeSystemPrompt(jobDescription);
    const userPrompt = resumeUserPrompt(userProfile);

    const messages: ChatCompletionCreateParamsNonStreaming["messages"] = [
      {
        role: "system",
        content: systemPrompt,
      },
      {
        role: "user",
        content: userPrompt,
      },
    ];

    const response = await this.client.chat.completions.create({
      model: this.model,
      temperature: this.temperature,
      messages,
    });
    logger.info(`Response generate response from OpenAI: ${response}`);

    const completion = response.choices[0]?.message?.content?.trim();
    logger.info(`Completion: ${JSON.stringify(completion, null, 2)}`);
    if (!completion) {
      throw new Error("Empty response from OpenAI");
    }

    return completion;
  }

  async createChatCompletion(
    messages: Array<{ role: "system" | "user"; content: string }>,
    temperature: number = 0.7,
    responseFormat?: { type: "json_object" },
  ): Promise<string> {
    const response = await this.client.chat.completions.create({
      model: this.model,
      temperature,
      messages,
      ...(responseFormat && { response_format: responseFormat }),
    });

    const completion = response.choices[0]?.message?.content?.trim();
    if (!completion) {
      throw new Error("Empty response from OpenAI");
    }

    return completion;
  }
}

const openAIClient = new OpenAIClient();

export default openAIClient;
