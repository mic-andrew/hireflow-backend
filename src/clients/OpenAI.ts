// client for openai

// create class for openai client
import OpenAI from "openai";

class OpenAIClient {
  private client: OpenAI;
  private model: string;
  private defaultConfig: ChatCompletionCreateParamsNonStreaming;

  constructor() {
    this.client = new OpenAI();
    this.model = process.env.OPENAI_MODEL || "gpt-4o-mini";

    this.defaultConfig = {
      model: this.model,
      messages: [{ role: "user", content: "" }],
      temperature: 0.7,
      max_tokens: 1000,
      top_p: 1,
      frequency_penalty: 0,
      presence_penalty: 0,
    };
  }

  async generateResume(jobDescription: string) {
    const response = await this.client.chat.completions.create({
      ...this.defaultConfig,
      messages: [
        ...this.defaultConfig.messages,
        { role: "user", content: jobDescription },
      ],
    });
    return response.choices[0].message.content;
  }
}

export default OpenAI;