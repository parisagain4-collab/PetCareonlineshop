export function assetUrl(path: string): string {
  const base = import.meta.env.BASE_URL || './'
  return `${base}${path.replace(/^\//, '')}`
}

export function productImage(filename: string): string {
  return assetUrl(`products/${filename}`)
}
