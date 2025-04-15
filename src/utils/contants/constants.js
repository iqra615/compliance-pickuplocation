export const formatNumber = number => {
  return new Intl.NumberFormat().format(number)
}

export const allowedFileTypes = [
  'doc',
  'docx',
  'xlsx',
  'csv',
  'pptx',
  'pdf',
  'jpg',
  'jpeg',
  'png',
  'gif',
  'bmp',
  'tiff',
  'tif'
]
export const allowedMbSize = '10 MB'
export const maxFileSize = 10 * 1024 * 1024

export const cleanRoute = route => {
  return route.replace(/\/[a-f0-9\-]{36}$/, '')
}
