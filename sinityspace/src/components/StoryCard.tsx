type Story = {
  id: string;
  name: string;
  description: string;
  photoUrl: string;
  createdAt: string;
}

export default function StoryCard({ story }: { story: Story }) {
  return (
    <div className="border p-4 rounded-lg shadow-md">
      <img src={story.photoUrl} alt={story.name} className="rounded-md w-full h-48 object-cover mb-2" />
      <h3 className="font-bold">{story.name}</h3>
      <p className="text-sm text-gray-500">{new Date(story.createdAt).toLocaleString()}</p>
      <p>{story.description}</p>
    </div>
  )
}
