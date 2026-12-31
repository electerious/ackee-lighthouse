import createReports from './utils/create-reports.js'

const readRequired = (name) => {
  const value = process.env[name]?.trim()

  if (!value) throw new Error(`Missing required environment variable: ${name}`)

  return value
}

const readList = (name) => {
  const entries = readRequired(name)
    .split(',')
    .map((entry) => entry.trim())

  if (entries.includes('')) throw new Error(`${name} must not contain empty entries`)

  return entries
}

const endpoint = readRequired('ACKEE_ENDPOINT')
const eventIds = readList('ACKEE_EVENT_ID')
const urls = readList('URL')

if (eventIds.length !== urls.length) {
  throw new Error('ACKEE_EVENT_ID and URL must contain the same number of entries')
}

const events = eventIds.map((id) => ({ id }))
const audit = process.env.AUDIT ?? 'speed-index.numericValue'

const headers = new Headers({
  'Content-Type': 'application/json',
})

await createReports(endpoint, headers, events, urls, audit)
