export default function HomePage() {
  return (
    <section className="flex min-h-[70vh] items-center justify-center bg-base-200 px-4 py-20">
      <div className="mx-auto max-w-3xl text-center">
        <div className="mx-auto mb-6 h-1.5 w-16 rounded-full bg-primary" />
        <h1 className="text-4xl font-extrabold tracking-tight text-base-content sm:text-5xl md:text-6xl">
          CommunityCare
        </h1>
        <p className="mt-5 text-lg text-base-content/70 sm:text-xl">
          Create, join and track social service events in your community.
        </p>
      </div>
    </section>
  );
}
