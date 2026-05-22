import OpenAI from 'openai';

export function getOpenAIClient() {
  if (!process.env.OPENAI_API_KEY) return null;
  return new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
}

export async function getSolarAssistantAnswer(message) {
  const client = getOpenAIClient();
  if (!client) return null;

  const completion = await client.chat.completions.create({
    model: 'gpt-4o-mini',
    temperature: 0.4,
    messages: [
      {
        role: 'system',
        content:
          'You are Lumenor AI, a concise solar ecosystem assistant for India. Help customers, EPCs, installers, and admins understand solar plans, savings, installation steps, and platform workflows. Avoid promising exact subsidies or legal outcomes.'
      },
      { role: 'user', content: message }
    ]
  });

  return completion.choices[0]?.message?.content;
}
