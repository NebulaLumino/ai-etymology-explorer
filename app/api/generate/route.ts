import { NextRequest, NextResponse } from 'next/server';

function getClient() {
  const OpenAI = require('openai');
  return new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
    baseURL: 'https://api.deepseek.com/v1',
  });
}

export async function POST(req: NextRequest) {
  try {
    const { word, language, depth } = await req.json();
    if (!word) return NextResponse.json({ error: 'Word is required' }, { status: 400 });

    const client = getClient();
    const wordCount = depth === 'brief' ? '~200' : depth === 'deep' ? '~800' : '~500';

    const systemPrompt = `You are an expert linguist and etymologist. Trace the etymological roots, linguistic evolution, and semantic shifts of words and phrases. Explain proto-language origins, cognates across languages, morphological patterns, and how meaning has transformed over time. Be precise and scholarly.`;

    const userPrompt = `Provide a detailed etymological and linguistic analysis of the following word or phrase:\n\nWord/Phrase: "${word}"\nLanguage of Interest: ${language || 'All languages'}\nTarget Length: ${wordCount} words\n\nInclude: Proto-language origin, root morphemes, cognates, semantic shifts, and related linguistic patterns.`;

    const completion = await client.chat.completions.create({
      model: 'deepseek-chat',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt },
      ],
      temperature: 0.6,
    });

    return NextResponse.json({ result: completion.choices[0].message.content });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
