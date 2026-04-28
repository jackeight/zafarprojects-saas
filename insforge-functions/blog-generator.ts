const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
}

export default async function (req: Request): Promise<Response> {
  if (req.method === 'OPTIONS') {
    return new Response(null, { status: 204, headers: corsHeaders })
  }

  if (req.method !== 'POST') {
    return new Response(JSON.stringify({ error: 'Method not allowed' }), {
      status: 405,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    })
  }

  try {
    const payload = await req.json()
    const article = `# ${payload.topic}

## Introduction
${payload.keyword} matters because high-quality content drives durable organic growth.

## Core Strategy
Use audience intent mapping, content clusters, and clear structure to improve discoverability.

## Execution Framework
Build a repeatable workflow for ideation, drafting, publishing, and distribution.

## FAQ
### How long should this post be?
${payload.wordCount} words is a strong baseline.

### Which tone performs best?
${payload.tone} tone works well for clear and conversion-focused messaging.`

    return new Response(JSON.stringify({ article }), {
      status: 200,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    })
  } catch {
    return new Response(JSON.stringify({ error: 'Invalid JSON body' }), {
      status: 400,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    })
  }
}
