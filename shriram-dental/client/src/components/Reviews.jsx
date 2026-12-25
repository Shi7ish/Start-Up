import { clinic } from '../content.js';

export default function Reviews() {
  return (
    <section id="reviews" className="mx-auto max-w-6xl px-4 py-16 md:py-24">
      <h2 className="text-3xl font-semibold md:text-4xl">From our patients</h2>
      {clinic.sampleReviews && (
        <p className="mt-3 text-sm font-medium text-amber-700">Sample layout only. These are not real patient reviews.</p>
      )}
      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {clinic.reviews.map((review, i) => (
          <figure key={i} className="rounded-3xl bg-sky-50 p-6">
            <p role="img" aria-label="5 out of 5 stars" className="text-xl text-amber-500">★★★★★</p>
            <blockquote className="mt-3">{review.text}</blockquote>
            <figcaption className="mt-4 font-semibold">
              {review.name}{clinic.sampleReviews && ' · Sample'}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
