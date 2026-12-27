import { expect, it, vi } from 'vitest'
import { createStreamingAnswerResponse } from '@/lib/openrouter/streaming'

vi.mock('@/lib/env', () => ({ getOpenRouterApiKeys: () => [], hasOllama: () => false }))
vi.mock('@/lib/logger', () => ({ logger: { debug() {}, info() {}, warn() {}, error() {} } }))

async function measureFallback(size: number) {
  const context = Array.from({ length: size }, (_, index) => ({
    title: `Fixture document ${index + 1}`,
    link: `https://example.com/document/${index + 1}`,
    snippet: 'The fixture records a release date of 2026-01-01. '.repeat(6).trim(),
  }))
  const started = performance.now()
  const stream = createStreamingAnswerResponse('fixture release date', async () => context)
  const events = (await new Response(stream).text()).trim().split('\n\n')
    .map(line => JSON.parse(line.slice('data: '.length)))
  const elapsed = performance.now() - started
  const sources = events.find(event => event.type === 'sources')
  const terminal = events.at(-1)
  return { events, sources, terminal, elapsed }
}

it.each([0, 1, 5, 10])('checks the local answer stream with %i saved sources', async size => {
  const trial = await measureFallback(size)
  if (size === 0) {
    expect(trial.sources).toBeUndefined()
    expect(trial.events.some(event => event.type === 'token')).toBe(false)
    expect(trial.terminal.type).toBe('error')
  } else {
    expect(trial.sources.sources).toHaveLength(size)
    expect(trial.terminal).toMatchObject({ type: 'done', model: 'synthesis/local' })
    expect(trial.terminal.content.match(/https:\/\/example\.com\/document\//g)).toHaveLength(size)
  }
})

it.skipIf(process.env.SEEKENGINE_RESEARCH_BENCHMARK !== '1')('measures full in-process event consumption', async () => {
  for (const size of [0, 1, 5, 10]) {
    for (let i = 0; i < 20; i++) await measureFallback(size)
    const times: number[] = []
    let expectedTerminal = 0
    for (let i = 0; i < 100; i++) {
      const { terminal, elapsed } = await measureFallback(size)
      if (terminal.type === (size ? 'done' : 'error')) expectedTerminal++
      times.push(elapsed)
    }
    times.sort((a, b) => a - b)
    console.log(JSON.stringify({ size, runs: times.length, expectedTerminal,
      medianMs: Number(((times[49] + times[50]) / 2).toFixed(3)), p95Ms: Number(times[94].toFixed(3)) }))
    expect(expectedTerminal).toBe(100)
  }
})
