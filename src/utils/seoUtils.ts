import { JournalArticle } from '../types/journal';

const BASE_URL = 'https://darane148.github.io/darane_portfolio/';
const DEFAULT_TITLE = 'Darane Shivanganam | Advertisement Director & Filmmaker in Erode';
const DEFAULT_DESC = 'Darane Shivanganam is an Advertisement Director, Shoot Coordinator at Twinkle Media, and Filmmaker in Erode, Tamil Nadu, creating cinematic advertisements, brand films, social media reels and commercial video productions.';
const DEFAULT_IMAGE = 'https://darane148.github.io/darane_portfolio/darane.png';

export function updateArticleSeo(article: JournalArticle | null) {
  if (typeof document === 'undefined') return;

  let jsonLdScript = document.getElementById('article-jsonld');

  if (!article) {
    // Restore default homepage metadata
    document.title = DEFAULT_TITLE;
    setMetaTag('name', 'description', DEFAULT_DESC);
    setMetaTag('property', 'og:title', DEFAULT_TITLE);
    setMetaTag('property', 'og:description', DEFAULT_DESC);
    setMetaTag('property', 'og:url', BASE_URL);
    setMetaTag('property', 'og:image', DEFAULT_IMAGE);
    setMetaTag('property', 'og:type', 'website');
    setMetaTag('name', 'twitter:title', DEFAULT_TITLE);
    setMetaTag('name', 'twitter:description', DEFAULT_DESC);
    setMetaTag('name', 'twitter:image', DEFAULT_IMAGE);

    setCanonicalUrl(BASE_URL);

    // Remove article JSON-LD if present
    if (jsonLdScript) {
      jsonLdScript.remove();
    }
    return;
  }

  // Article active SEO
  const articleUrl = `${BASE_URL}#journal/${article.slug}`;
  const pageTitle = `${article.title} | Darane Shivanganam`;

  document.title = pageTitle;
  setMetaTag('name', 'description', article.excerpt);
  setMetaTag('property', 'og:title', pageTitle);
  setMetaTag('property', 'og:description', article.excerpt);
  setMetaTag('property', 'og:url', articleUrl);
  setMetaTag('property', 'og:image', article.featuredImage || DEFAULT_IMAGE);
  setMetaTag('property', 'og:type', 'article');
  setMetaTag('name', 'twitter:title', pageTitle);
  setMetaTag('name', 'twitter:description', article.excerpt);
  setMetaTag('name', 'twitter:image', article.featuredImage || DEFAULT_IMAGE);

  setCanonicalUrl(articleUrl);

  // Inject or update Article JSON-LD with Graph containing BlogPosting and BreadcrumbList
  const canonicalPersonUrl = `${BASE_URL}#person`;
  const graphSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BlogPosting',
        '@id': `${articleUrl}#article`,
        'mainEntityOfPage': {
          '@type': 'WebPage',
          '@id': articleUrl
        },
        'headline': article.title,
        'description': article.excerpt,
        'image': [article.featuredImage || DEFAULT_IMAGE],
        'datePublished': article.publishedAt,
        'dateModified': article.updatedAt,
        'author': {
          '@type': 'Person',
          '@id': canonicalPersonUrl,
          'name': article.author.name,
          'jobTitle': article.author.role,
          'url': BASE_URL,
          'image': article.author.image,
          'sameAs': article.author.sameAs
        },
        'publisher': {
          '@type': 'Person',
          '@id': canonicalPersonUrl,
          'name': 'Darane Shivanganam',
          'url': BASE_URL
        },
        'keywords': article.tags.join(', ')
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${articleUrl}#breadcrumb`,
        'itemListElement': [
          {
            '@type': 'ListItem',
            'position': 1,
            'name': 'Home',
            'item': BASE_URL
          },
          {
            '@type': 'ListItem',
            'position': 2,
            'name': 'Journal',
            'item': `${BASE_URL}#journal`
          },
          {
            '@type': 'ListItem',
            'position': 3,
            'name': article.title,
            'item': articleUrl
          }
        ]
      }
    ]
  };

  if (!jsonLdScript) {
    jsonLdScript = document.createElement('script');
    jsonLdScript.id = 'article-jsonld';
    jsonLdScript.setAttribute('type', 'application/ld+json');
    document.head.appendChild(jsonLdScript);
  }
  jsonLdScript.textContent = JSON.stringify(graphSchema, null, 2);
}

function setMetaTag(attr: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function setCanonicalUrl(url: string) {
  let el = document.querySelector('link[rel="canonical"]');
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', 'canonical');
    document.head.appendChild(el);
  }
  el.setAttribute('href', url);
}
