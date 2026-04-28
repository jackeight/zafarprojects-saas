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
    const proposal = `Hi there,

I can help you deliver a high-quality ${payload.projectType} project within your ${payload.budget} budget. I have ${payload.experience} experience and can tailor this for ${payload.platform}.

Best,
Your Name`

    return new Response(
      JSON.stringify({
        proposal,
        followUp: 'Checking in on my proposal. Happy to share a quick timeline and execution plan.',
        shortPitch: `I build ${payload.projectType} projects with clear timelines and conversion-focused execution.`,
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
