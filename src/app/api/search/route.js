import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.API_KEY); 
const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

async function searchResult(query) {
  const response = await model.generateContent({
    contents: [
      {
        role: "user",
        parts: [
          {
            text: `You are an AI agent who is given the task to summarise the documentation of : ${query} so that is descriptive, begineer friendly, insightfull and easy to understand without leaving any important points. Also provide reference links to the most closely related keywords or topics in the documentation at the end. The count of references depends on how many the result reqquires. The references should stricktly be from the official documentation of the language/framework/library. Strictly don't use markdown anotations like #, ##, ###, backticks(\`\`), -, _,  *, **, > and others in json content. You can use those symbols if they are needed as text in code or any other part of ther content instead of being used as markdown formatting. Break it into sections like heading1, heading2, heading3, paragraph, code, list.`
          }
        ]
      }
    ],
    generationConfig: {
        responseMimeType: "application/json",
        responseSchema: {
            type: "array",
            items: {
            type: "object",
            properties: {
                type: {
                type: "string",
                enum: ["heading1", "heading2", "paragraph", "code", "list", "references"]
                },
                content: { type: "string" },
                language: { type: "string" }, 
                references: {                 
                type: "array",
                items: { type: "string", format: "uri" }
                }
            },
            required: ["type", "content"]
            }
        }
    }
  });

  return response.response.candidates[0].content.parts[0].text;
}


export async function POST(request) {  
  try {
    const { query } = await request.json();  

    if (!query) {
      return Response.json({ error: "Query is required" }, { status: 400 }); 
    }

    const result = await searchResult(query); 
    return Response.json({ results: JSON.parse(result) }, { status: 200 }); 
    
  } catch (error) {
    console.error("Search error:", error);
    return Response.json({ error: error.message }, { status: 500 });
  }
}
