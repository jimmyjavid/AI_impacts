import "dotenv/config";
import { ChatGroq } from "@langchain/groq";
import { PromptTemplate } from "@langchain/core/prompts";
import { StringOutputParser } from "@langchain/core/output_parsers";

// Check Groq API Key
if (!process.env.GROQ_API_KEY) {
  console.warn("⚠️ GROQ_API_KEY is not set. LLM call will fail.");
} else {
  console.log("✅ GROQ_API_KEY is set.", process.env.GROQ_API_KEY);
}

// Initialize Groq LLM
const model = new ChatGroq({
  apiKey: process.env.GROQ_API_KEY, // ✅ correct key
  model: "llama-3.3-70b-versatile",          // You can choose another Groq model
  temperature: 0.7,
});
// Create prompt
const prompt = PromptTemplate.fromTemplate(
  "Explain the concept of {topic} in simple terms."
);

const outputParser = new StringOutputParser();
// Create chain
const chain = prompt.pipe(model).pipe(outputParser);

// Async function to run the chain
async function main() {
  const response = await chain.invoke({
    topic: "love and art",
  });

  // Log the actual response
  console.log("\n🧠 Response from Groq LLM:\n");
  console.log(response);
}

main().catch(console.error);

export { chain };
