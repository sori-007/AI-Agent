import "dotenv/config";
import { createReactAgent } from "@langchain/langgraph/prebuilt";
import { ChatAnthropic } from "@langchain/anthropic";
import { z } from "zod";
import { tool } from "@langchain/core/tools";
import { MemorySaver } from "@langchain/langgraph";

/**
 * Weather tool
 */
const weatherTool = tool(
  async ({ query }) => {
    console.log("query:", query);
    return `The weather in ${query} is `;
  },
  {
    name: "weather",
    description: "Get the weather for a given location",
    schema: z.object({
    query: z.string().describe("Location to get the weather for"),
    }),
  }
);

const model = new ChatAnthropic({
  model: "claude-3-haiku-20240307",
  apiKey: process.env.ANTHROPIC_API_KEY,
});

const checkpointer = new MemorySaver();

export const agent = createReactAgent({
  llm: model,
  tools: [weatherTool],
  checkpointer, // ✅ correct property name
});



