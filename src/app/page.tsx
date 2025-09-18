export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 text-center">
      <h1 className="text-4xl font-bold text-blue-600 mb-4">
        Welcome to My Next.js 15 Website
      </h1>
      <p className="text-lg text-gray-700 mb-6">
        Ye Home Page hai, jo Next.js aur Tailwind CSS se bana hai.
      </p>
      <img
        src="/pic.jpg"
        alt="Sample"
        className="w-64 h-64 rounded-lg shadow-lg"
      />
    </div>
  );
}