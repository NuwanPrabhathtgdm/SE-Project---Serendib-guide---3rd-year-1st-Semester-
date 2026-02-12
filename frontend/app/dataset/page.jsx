export default function DatasetPage() {
  return (
    <main className="mx-auto max-w-4xl px-6 py-16">
      <h1 className="mb-4 text-3xl font-bold">Sample Dataset</h1>
      <p className="text-gray-600 mb-6">Below is a small sample dataset you can download and use for testing or demos.</p>
      <a href="/datasets/sample.csv" download className="inline-block rounded bg-yellow-500 px-4 py-2 text-white hover:bg-yellow-600">Download CSV</a>
      <section className="mt-8">
        <h2 className="mb-2 font-semibold">Preview</h2>
        <pre className="rounded bg-gray-100 p-4 text-sm text-gray-700">
id,name,role,location
1,Amal,Guide,Galle
2,Sita,Driver,Kandy
3,Kumar,Guide,Colombo
4,Leela,Driver,Anuradhapura
5,Raj,Guide,Nuwara Eliya
        </pre>
      </section>
    </main>
  );
}
