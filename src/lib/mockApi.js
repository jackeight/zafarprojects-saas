const delay = (ms = 500) => new Promise((resolve) => setTimeout(resolve, ms))

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || ''
const API_TOKEN = import.meta.env.VITE_API_TOKEN || ''
const API_TIMEOUT = Number(import.meta.env.VITE_API_TIMEOUT_MS || 20000)

const endpoints = {
  youtube: import.meta.env.VITE_ENDPOINT_YOUTUBE || '/api/generate/youtube',
  blog: import.meta.env.VITE_ENDPOINT_BLOG || '/api/generate/blog',
  titles: import.meta.env.VITE_ENDPOINT_TITLES || '/api/generate/titles',
  proposal: import.meta.env.VITE_ENDPOINT_PROPOSAL || '/api/generate/proposal',
  hooks: import.meta.env.VITE_ENDPOINT_HOOKS || '/api/generate/hooks',
}

function withTimeout(ms) {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), ms)
  return { controller, timer }
}

function isBackendConfigured() {
  return Boolean(API_BASE_URL)
}

function shuffleArray(array) {
  const shuffled = [...array]
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
  }
  return shuffled
}

async function callBackend(path, payload) {
  const { controller, timer } = withTimeout(API_TIMEOUT)
  try {
    const response = await fetch(`${API_BASE_URL}${path}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(API_TOKEN ? { Authorization: `Bearer ${API_TOKEN}` } : {}),
      },
      body: JSON.stringify(payload),
      signal: controller.signal,
    })
    if (!response.ok) {
      const detail = await response.text()
      throw new Error(`Backend error ${response.status}: ${detail || response.statusText}`)
    }
    return response.json()
  } finally {
    clearTimeout(timer)
  }
}

function normalizeError(error) {
  if (error?.name === 'AbortError') {
    return new Error('Request timed out. Please try again.')
  }
  return error instanceof Error ? error : new Error('Unexpected API error.')
}

async function localFallback(path, payload) {
  await delay()
  if (path === endpoints.youtube) {
    const introVariations = [
      `In this video, we break down ${payload.keyword} in a ${payload.tone} tone and show practical ways to get better results faster.`,
      `Today, I'm diving deep into ${payload.keyword} with a ${payload.tone} approach to help you achieve faster results.`,
      `Let's explore ${payload.keyword} together - I'll share ${payload.tone} strategies that deliver real results.`,
      `Discover how to master ${payload.keyword} with these ${payload.tone} techniques that work.`,
    ]
    return {
      description: `Video Title: ${payload.videoTitle}\n\n${introVariations[Math.floor(Math.random() * introVariations.length)]}\n\n${payload.includeTimestamps ? '00:00 Intro\n01:28 Strategy\n03:47 Execution\n06:12 Key Mistakes\n08:05 Final Tips\n' : ''}${payload.includeHashtags ? '\n#ai #contentcreation #growth' : ''}`,
    }
  }
  if (path === endpoints.blog) {
    return {
      article: `# ${payload.topic}\n\n## Introduction\n${payload.keyword} matters because high-quality content drives durable organic growth.\n\n## Core Strategy\nUse audience intent mapping, content clusters, and clear structure to improve discoverability.\n\n## FAQ\n### How long should this post be?\n${payload.wordCount} words is a strong baseline.`,
    }
  }
  if (path === endpoints.titles) {
    const base = payload.topic || 'your topic'
    const originalTitles = [
      `I Tested ${base} for 30 Days. Here is What Happened`,
      `The ${payload.audience} Playbook for ${base}`,
      `7 Mistakes Killing Your ${base} Growth`,
      `How to Get 10x Results with ${base}`,
      `Before You Post About ${base}, Read This`,
      `The Fastest Way to Improve ${base} Today`,
      `${base}: Beginner to Pro in One Framework`,
      `The Truth About ${base} Nobody Mentions`,
      `How Top Creators Make ${base} Go Viral`,
      `Stop Doing This Before You Publish About ${base}`,
    ]
    return {
      titles: shuffleArray(originalTitles),
      thumbnailText: 'You are one framework away from 10x clicks',
    }
  }
  if (path === endpoints.proposal) {
    return {
      proposal: `Hi there,\n\nI can help you deliver a high-quality ${payload.projectType} project within your ${payload.budget} budget.\n\nBest,\nYour Name`,
      followUp: 'Checking in on my proposal. Happy to share a quick execution plan.',
      shortPitch: `I build ${payload.projectType} projects with clear timelines and conversion-focused execution.`,
    }
  }
  return {
    hook: [
      `Most ${payload.niche} creators are missing this simple ${payload.platform} growth lever.`,
      `What if I told you ${payload.niche} success isn't about ${payload.goal}?`,
      `The ${payload.platform} hack that ${payload.audience} aren't talking about.`,
    ][Math.floor(Math.random() * 3)],
    body: `If your goal is ${payload.goal}, build content around one pain point and one promise.`,
    cta: 'Comment "HOOKS" and I will share a repeatable template.',
    carousel: 'Slide 1: Problem\nSlide 2: Why it matters\nSlide 3: What to do\nSlide 4: Example\nSlide 5: CTA',
  }
}

async function requestGenerator(path, payload) {
  try {
    if (isBackendConfigured()) {
      return await callBackend(path, payload)
    }
    return await localFallback(path, payload)
  } catch (error) {
    // If endpoint is not deployed yet, keep the app usable with local responses.
    if (error instanceof Error && error.message.includes('Backend error 404')) {
      return localFallback(path, payload)
    }
    throw normalizeError(error)
  }
}

export async function generateYouTubeDescription(payload) {
  const data = await requestGenerator(endpoints.youtube, payload)
  return data.description || data.output || ''
}

export async function generateBlog(payload) {
  const data = await requestGenerator(endpoints.blog, payload)
  return data.article || data.output || ''
}

export async function generateViralTitles(payload) {
  const data = await requestGenerator(endpoints.titles, payload)
  return data.titles || []
}

export async function generateViralTitlePack(payload) {
  const data = await requestGenerator(endpoints.titles, payload)
  return {
    titles: data.titles || [],
    thumbnailText: data.thumbnailText || data.thumbnail || '',
  }
}

export async function generateProposal(payload) {
  return requestGenerator(endpoints.proposal, payload)
}

export async function generateSocialHooks(payload) {
  return requestGenerator(endpoints.hooks, payload)
}
