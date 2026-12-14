const domain = process.env.VERCEL_PROJECT_PRODUCTION_URL
export const baseUrl = process.env.SITE_URL || (domain ? `https://${domain}` : 'http://localhost:3000')
export const title = 'Ethan Tan — Software Engineer'
export const description = 'Software engineer at Google building ML infrastructure for Gemini safety. Carnegie Mellon AI graduate interested in mechanistic interpretability, inference optimization and distributed systems.'
