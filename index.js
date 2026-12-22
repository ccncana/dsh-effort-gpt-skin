import { createRequire } from 'node:module'

function loadSchema() {
  const anchors = []
  if (typeof process.env.DSH_INSTALL_DIR === 'string' && process.env.DSH_INSTALL_DIR !== '') {
    anchors.push(process.env.DSH_INSTALL_DIR.replace(/[\\/]+$/, '') + '/package.json')
  }
  if (typeof process.argv[1] === 'string' && process.argv[1] !== '') anchors.push(process.argv[1])
  for (const anchor of anchors) {
    try {
      const module = createRequire(anchor)('@deepseek-ai/schemastery')
      const factory = module?.default ?? module
      if (factory && typeof factory.object === 'function') return factory
    } catch {
      // Try the next anchor; the runtime ships Schemastery beside the CLI entry.
    }
  }
  return null
}

const Schema = loadSchema()

export const Config = Schema === null
  ? undefined
  : Schema.object({
    style: Schema.union([Schema.const('gpt'), Schema.const('aurora'), Schema.const('nebula')])
      .default('gpt')
      .volatile(),
  })

export function apply() {}
