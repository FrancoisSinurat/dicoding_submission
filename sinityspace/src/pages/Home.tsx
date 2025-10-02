import { useEffect, useState } from 'react'
import StoryCard from '../components/StoryCard'
import { getAllStories } from '../services/api'

type Story = {
  id: string;
  name: string;
  description: string;
  photoUrl: string;
  createdAt: string;
}

export default function Home() {
  const [stories, setStories] = useState<Story[]>([])

  useEffect(() => {
    const token = localStorage.getItem('token') || ''
    getAllStories(token, true).then(setStories)
  }, [])

  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold mb-4">Semua Cerita</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {stories.map((story) => (
          <StoryCard key={story.id} story={story} />
        ))}
      </div>
    </main>
  )
}
