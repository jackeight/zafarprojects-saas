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
    const intros = [
      'In this video, we break down',
      'Today we cover',
      'This guide explains',
      'We are diving into',
    ]
    const outcomes = [
      'practical ways to get better results faster.',
      'a repeatable framework you can apply immediately.',
      'simple tactics that improve output quality.',
      'high-impact steps for creator growth.',
    ]
    const ctas = [
      'Subscribe for more creator growth playbooks.',
      'Comment your biggest bottleneck below.',
      'Save this video for your next content sprint.',
      'Share this with a creator who needs it.',
    ]
    const tagSets = [
      '#ai #contentcreation #growth',
      '#youtubegrowth #creatorstrategy #aicontent',
      '#digitalmarketing #creatorbusiness #contenttips',
      '#viraltips #ytstrategy #onlinegrowth',
    ]
    const variant = Math.floor(Math.random() * intros.length)
    const description = `Video Title: ${payload.videoTitle}

${intros[variant]} ${payload.keyword} in a ${payload.tone} tone and share ${outcomes[variant]}

${ctas[variant]}

${payload.includeTimestamps ? '00:00 Intro\n01:28 Strategy\n03:47 Execution\n06:12 Key Mistakes\n08:05 Final Tips\n' : ''}${payload.includeHashtags ? `\n${tagSets[variant]}` : ''}`

    return new Response(JSON.stringify({ description }), {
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
