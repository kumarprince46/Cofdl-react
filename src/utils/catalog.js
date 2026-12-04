// Helpers for showing the public catalogue (/v1/public) on the website.

export const placeholderImage = (text = 'No image', w = 600, h = 400) =>
  `https://placehold.co/${w}x${h}/2A3F6A/FFFFFF?text=${encodeURIComponent(text)}`

export const equipmentImage = (item) => item?.images?.[0] || placeholderImage(item?.name || 'Equipment')

export const equipmentPath = (item) => `/equipment/${item.category?.slug || 'all'}/${item.slug}`

export const quotePath = (item) => `/request-quote?equipment=${item._id}`

// "160" + "ton" -> "160 ton"
export const specText = (spec) => [spec.value, spec.unit].filter(Boolean).join(' ')

// The few specs a listing card shows: the highlighted ones, else the first four.
export const cardSpecs = (item) => {
  const specs = item.specs || []
  const highlighted = specs.filter((s) => s.highlight)
  return (highlighted.length ? highlighted : specs).slice(0, 4)
}

export const CONDITION_OPTIONS = [
  { value: 'new', label: 'New' },
  { value: 'used', label: 'Used' },
  { value: 'refurbished', label: 'Refurbished' }
]
