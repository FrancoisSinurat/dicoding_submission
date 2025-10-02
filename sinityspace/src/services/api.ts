const BASE_URL = 'https://story-api.dicoding.dev/v1'

export async function getAllStories(token: string, withLocation = false) {
  const res = await fetch(`${BASE_URL}/stories?location=${withLocation ? 1 : 0}`, {
    headers: {
      Authorization: `Bearer ${token}`
    }
  })
  const data = await res.json()
  return data.listStory
}
