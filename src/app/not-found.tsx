import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-[78rem] px-6 pb-28 pt-40 sm:px-10 lg:px-16">
      <h1 className="text-5xl font-semibold tracking-[-0.03em] text-ink">This page doesn&rsquo;t exist</h1>
      <p className="mt-5 max-w-xl text-lg text-haze">The link may be out of date. Projects and their case studies are listed on the projects page.</p>
      <div className="mt-8 flex gap-6">
        <Link href="/" className="link text-ink">
          Go to the home page
        </Link>
        <Link href="/projects" className="link text-ink">
          Browse projects
        </Link>
      </div>
    </div>
  );
}
