export const pct = (p: number) => (p > 0.999 ? 'over 99.9%' : p < 0.001 ? 'under 0.1%' : `${(p * 100).toFixed(1)}%`)
export const width = (p: number) => `${(p * 100).toFixed(1)}%`
