const endpoint = 'https://commons.wikimedia.org/w/api.php'
const limit = 6
const cache = new Map()
const coverCache = new Map()
const coverQueue = []
let activeCoverQueries = 0

const localFiles = {
  manali: 'File:Hadimba Devi Mandir.jpg',
  kasol: 'File:Kasol mountain view.jpg',
  goa: 'File:Palolem Beach, south Goa.jpg',
  jaipur: 'File:Jaipur - Amber Fort.jpg',
}

const ambiguousLandmarks = new Set(['City Palace', 'Botanical Garden', 'Promenade Beach', 'Government Museum', 'Indian Museum', 'Marine Drive', 'Zero Point'])

export const localPhotoCredits = {
  manali: { credit: 'Rishabh gaur', license: 'CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Hadimba_Devi_Mandir.jpg' },
  kasol: { credit: 'BenSalo', license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/', source: 'https://commons.wikimedia.org/wiki/File:Kasol_mountain_view.jpg' },
  goa: { credit: 'Mahabalaindia', source: 'https://commons.wikimedia.org/wiki/File:Palolem_Beach,_south_Goa.jpg' },
  jaipur: { credit: 'Ravikiranr at Wikivoyage', source: 'https://commons.wikimedia.org/wiki/File:Jaipur_-_Amber_Fort.jpg' },
}

function plainText(value) {
  const document = new DOMParser().parseFromString(value || '', 'text/html')
  return (document.body.textContent || '').trim()
}

function normalize(value) {
  return value.normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim()
}

function mediaUrl(value, hosts) {
  try {
    const url = new URL(value)
    return url.protocol === 'https:' && hosts.includes(url.hostname) ? url.href : ''
  } catch {
    return ''
  }
}

async function searchPhotos(query, place, signal) {
  const placeName = place.name.replaceAll('"', '')
  const location = ambiguousLandmarks.has(query) ? ' "' + placeName + '"' : ''
  const params = new URLSearchParams({
    action: 'query',
    format: 'json',
    formatversion: '2',
    origin: '*',
    generator: 'search',
    gsrnamespace: '6',
    gsrlimit: '8',
    gsrsearch: '"' + query.replaceAll('"', '') + '"' + location + ' filetype:bitmap',
    prop: 'imageinfo',
    iiprop: 'url|extmetadata|mime|size',
    iiurlwidth: '640',
    iiextmetadatafilter: 'Artist|Credit|LicenseShortName|LicenseUrl|ImageDescription|Attribution',
  })
  const response = await fetch(endpoint + '?' + params, { signal })
  if (!response.ok) throw new Error('Commons returned ' + response.status)
  const payload = await response.json()
  if (payload.error) throw new Error('Commons search failed')

  return (payload.query?.pages || []).sort((a, b) => a.index - b.index).flatMap(page => {
    const info = page.imageinfo?.[0]
    const metadata = info?.extmetadata
    const license = plainText(metadata?.LicenseShortName?.value)
    const credit = plainText(metadata?.Attribution?.value) || plainText(metadata?.Artist?.value) || plainText(metadata?.Credit?.value)
    const licenseUrl = mediaUrl(metadata?.LicenseUrl?.value?.replace(/^http:/, 'https:'), ['creativecommons.org', 'www.creativecommons.org'])
    const src = mediaUrl(info?.thumburl, ['upload.wikimedia.org', 'thumb.wikimedia.org'])
    const source = mediaUrl(info?.descriptionurl, ['commons.wikimedia.org'])
    const title = page.title.replace(/^File:/i, '').replace(/\.[^.]+$/, '').replaceAll('_', ' ')
    const searchable = normalize(title + ' ' + plainText(metadata?.ImageDescription?.value))
    if (!src || !source || !licenseUrl || !credit || !/^(CC BY(?:-SA)? [\d.]+|CC0(?: 1\.0)?)$/i.test(license)) return []
    if (!['image/jpeg', 'image/webp', 'image/png'].includes(info.mime) || info.width < 500 || info.height < 320) return []
    if (!(' ' + searchable + ' ').includes(' ' + normalize(query) + ' ')) return []
    return [{ id: page.title, title, src, source, credit, license, licenseUrl }]
  })
}

export async function getCommonsPhotos(place, signal) {
  if (cache.has(place.id)) return cache.get(place.id)
  const queryNames = [...new Set([...place.attractions, place.name])].slice(0, 4)
  const results = await Promise.allSettled(queryNames.map(query => searchPhotos(query, place, signal)))
  if (signal.aborted) throw signal.reason
  const groups = results.filter(result => result.status === 'fulfilled').map(result => result.value)
  if (!groups.length) throw new Error('Photo search unavailable')
  const photos = new Map()
  // Take one result per landmark before filling remaining slots.
  for (let index = 0; index < 8 && photos.size < limit; index++) {
    for (const group of groups) {
      const photo = group[index]
      if (photo && photo.id !== localFiles[place.id] && !photos.has(photo.id)) photos.set(photo.id, photo)
      if (photos.size === limit) break
    }
  }
  const gallery = [...photos.values()]
  if (groups.length === queryNames.length) cache.set(place.id, gallery)
  return gallery
}

async function findCover(place) {
  const signal = AbortSignal.timeout(8000)
  const queries = [...new Set([place.name, ...place.attractions.slice(0, 2)])]
  for (const query of queries) {
    const photos = await searchPhotos(query, place, signal)
    if (photos.length) return photos.slice(0, 3)
  }
  return []
}

function runCoverQueue() {
  while (activeCoverQueries < 3 && coverQueue.length) {
    const { place, resolve, reject } = coverQueue.shift()
    activeCoverQueries++
    findCover(place).then(resolve, reject).finally(() => {
      activeCoverQueries--
      runCoverQueue()
    })
  }
}

export function getCommonsCover(place) {
  const existing = cache.get(place.id)
  if (existing?.length) return Promise.resolve(existing.slice(0, 3))
  if (!coverCache.has(place.id)) {
    const request = new Promise((resolve, reject) => {
      coverQueue.push({ place, resolve, reject })
      runCoverQueue()
    }).catch(error => {
      coverCache.delete(place.id)
      throw error
    })
    coverCache.set(place.id, request)
  }
  return coverCache.get(place.id)
}
