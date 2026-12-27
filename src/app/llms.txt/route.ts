/**
 * llms.txt — machine-readable site summary for AI crawlers and answer engines.
 * Served as plain text at /llms.txt. Companion to the HTML page at /llm-txt.
 */

export const dynamic = 'force-static'

export async function GET() {
  const text = `# SeekEngine
## Open source AI search engine research project

### Summary
SeekEngine is an MIT-licensed research prototype for web search and LLM grounding. It combines results from multiple providers and passes retrieved excerpts to the answer model when available. Citation support is not automatically verified.

License: MIT
Homepage: https://seekengine.vercel.app
Source: https://github.com/archduke1337/SeekEngine
Research paper: https://archduke.is-a.dev/research/seekengine

### Pages
- / - Homepage with search
- /about - How it works / about
- /docs - Documentation and self-hosting guide
- /developer - Developer information and contributing
- /legal - Legal index
- /compliance - Data & compliance
- /privacy - Privacy policy
- /tos - Terms of service
- /robots - Crawler control documentation
- /llm-txt - This page (HTML rendering of this file)

### Crawl
- /robots.txt - Crawler rules; allows public pages, disallows internal /api/ routes; /results has noindex
- /sitemap.xml - XML sitemap of all public pages

### Notes
Generated answers can contain unsupported claims. Check the linked pages before relying on an answer.
`
  return new Response(text, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=86400',
    },
  })
}
