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
    return new Response(
      JSON.stringify({
        hook: `Most ${payload.niche} creators are missing this simple ${payload.platform} growth lever.`,
        body: `If your goal is ${payload.goal}, build content around one pain point, one promise, and one proof point.`,
        cta: 'Comment "HOOKS" and I will share a repeatable template.',
        carousel: 'Slide 1: Problem\nSlide 2: Why it matters\nSlide 3: What to do\nSlide 4: Example\nSlide 5: CTA',
      }),
      {
        status: 200,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      },
    )
  } catch {
    return new Response(JSON.stringify({ error: 'Invalid JSON body' }), {
      status: 400,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    })
  }
}
