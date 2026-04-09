import "dotenv/config";
import { ChatGoogleGenerativeAI } from "@langchain/google-genai";

const model = new ChatGoogleGenerativeAI({
  model: "gemini-2.5-flash-lite",
  apiKey: process.env.GOOGLE_API_KEY
});

const response = await model.invoke("Who is the greatest nba player of all time. Use a specific player give me the name and nothing else");  
console.log(response.content);

const response2 = await model.invoke("Write a paragraph on why" + response.content + " is the greatest players of all time?");
console.log(response2.content);