export const flattenObj = (obj, parent, res = {}) => {
  for (const key in obj) {
    const propName = parent ? parent + '.' + key : key
    if (typeof obj[key] == 'object') {
      flattenObj(obj[key], propName, res)
    } else {
      res[propName] = obj[key]
    }
  }
  return res
}

export const capitalize = (name) =>
  name
    .split(/(?=[A-Z])/)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')

export const saveThemeOverrides = async (data, setIsLoading, refreshData) => {
  setIsLoading(true)
  // Post to theme overrides
  const save = await fetch('/api/theme-overrides', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  })

  if (save.ok) {
    refreshData()
  }
}
