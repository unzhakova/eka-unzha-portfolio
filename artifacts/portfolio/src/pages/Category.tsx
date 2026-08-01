import { Link, useRoute } from "wouter";
import SiteNav from "@/components/nav/SiteNav";
import SiteIdentity from "@/components/SiteIdentity";
import { categoryBySlug, storiesIn } from "@/data/site";
import NotFound from "@/pages/not-found";
import "./category.css";

/** How the grid reads for a given number of works. A single tile spreads to the
 *  full measure rather than hanging in the corner of a four-column grid, where
 *  it would look like a page that failed to load. */
function densityClass(count: number) {
  if (count <= 1) {
    return "category-grid category-grid--single";
  }
  if (count === 2) {
    return "category-grid category-grid--pair";
  }
  return "category-grid category-grid--many";
}

export default function Category() {
  const [, params] = useRoute("/:slug");
  const category = params?.slug ? categoryBySlug(params.slug) : undefined;

  if (!category) {
    return <NotFound />;
  }

  const works = storiesIn(category.slug);

  return (
    <>
      <SiteIdentity />
      <SiteNav current={category.slug} className="site-nav--rail" />

      <main className="category">
        <header className="category-head">
          <h1 className="category-title">{category.label}</h1>
          <p className="category-blurb">{category.blurb}</p>
        </header>

        {works.length === 0 ? (
          <p className="category-empty">Sequence in preparation.</p>
        ) : (
          <div className={densityClass(works.length)}>
            {works.map((story) => (
              <Link
                key={story.slug}
                href={`/stories/${story.slug}`}
                className="category-tile"
              >
                <span className="category-tile__frame">
                  <img src={story.cover} alt="" loading="lazy" />
                </span>
                <span className="category-tile__title">{story.title}</span>
                <span className="category-tile__context">{story.context}</span>
                {story.note && (
                  <span className="category-tile__note">{story.note}</span>
                )}
              </Link>
            ))}
          </div>
        )}
      </main>
    </>
  );
}
