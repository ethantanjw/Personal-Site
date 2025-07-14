export const baseUrl = 'https://localhost:3000'

export default async function sitemap() {
  let routes = ['/', '/#experience'].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date().toISOString().split('T')[0],
  }))

  return [...routes]
}
