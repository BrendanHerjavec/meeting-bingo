import { NextRequest, NextResponse } from 'next/server';
import Anthropic from '@anthropic-ai/sdk';

export async function POST(req: NextRequest) {
  try {
    const { transcript } = await req.json();

    if (!transcript || transcript.trim().length < 50) {
      return NextResponse.json({ error: 'Transcript too short. Please provide more text.' }, { status: 400 });
    }

    const apiKey = process.env.ANTHROPIC_API_KEY;
    if (!apiKey) {
      return NextResponse.json({ error: 'Anthropic API key not configured.' }, { status: 500 });
    }

    const client = new Anthropic({ apiKey });

    const message = await client.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 1024,
      messages: [
        {
          role: 'user',
          content: `Analyze this meeting transcript. Extract the most repeated, cliché, jargon-heavy, or notable phrases and verbal habits. Return exactly 24 short phrases (2-6 words each) that would work as squares on a bingo card.

Prioritize phrases that are:
(a) said frequently in the transcript
(b) corporate jargon or buzzwords
(c) filler phrases unique to this team
(d) funny recurring verbal tics

Return ONLY a JSON array of 24 strings. No other text, no markdown, no explanation. Example: ["circle back", "synergies", "let's align"]

Transcript:
${transcript.slice(0, 15000)}`,
        },
      ],
    });

    const textContent = message.content.find(c => c.type === 'text');
    if (!textContent || textContent.type !== 'text') {
      return NextResponse.json({ error: 'No response from AI.' }, { status: 500 });
    }

    let phrases: string[];
    try {
      // Try to extract JSON array from the response
      const text = textContent.text.trim();
      const jsonMatch = text.match(/\[[\s\S]*\]/);
      if (!jsonMatch) throw new Error('No JSON array found');
      phrases = JSON.parse(jsonMatch[0]);
    } catch {
      return NextResponse.json({ error: 'Failed to parse AI response.' }, { status: 500 });
    }

    if (!Array.isArray(phrases) || phrases.length < 24) {
      return NextResponse.json({ error: 'AI returned insufficient phrases.' }, { status: 500 });
    }

    return NextResponse.json({ phrases: phrases.slice(0, 24) });
  } catch (e) {
    console.error('Analyze error:', e);
    return NextResponse.json({ error: 'Analysis failed. Please try again.' }, { status: 500 });
  }
}
