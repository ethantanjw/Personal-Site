import { baseUrl } from './site'

export default function sitemap() {
  return ['/', '/about'].map(path => ({ url: new URL(path, baseUrl).href }))
}
