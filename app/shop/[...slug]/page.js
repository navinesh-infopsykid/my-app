export default async function Page({ params }) {
  const { slug } = await params;

  return (
    <div className="text-2xl text-red-700">
      My Post: {slug[0]} / {slug[1]} / {slug[2]}
    </div>
  )
}