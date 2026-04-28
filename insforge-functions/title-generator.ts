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
    const topic = payload.topic || 'your topic'
    const titles = [
      `I Tested ${topic} for 30 Days. Here is What Happened`,
      `The ${payload.audience} Playbook for ${topic}`,
      `7 Mistakes Killing Your ${topic} Growth`,
      `How to Get 10x Results with ${topic}`,
      `Before You Post About ${topic}, Read This`,
      `The Fastest Way to Improve ${topic} Today`,
      `${topic}: Beginner to Pro in One Framework`,
      `The Truth About ${topic} Nobody Mentions`,
      `How Top Creators Make ${topic} Go Viral`,
      `Stop Doing This Before You Publish About ${topic}`,
    ]

    return new Response(
      JSON.stringify({
        titles,
        thumbnailText: 'You are one framework away from 10x clicks',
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
