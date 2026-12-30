import Image from 'next/image';
import { Header, Footer } from '../components';
import { researchPosts } from '../fleet-content';
import { indexImages, resolveResearchImage } from '../editorial-images';
import styles from '../editorial-index.module.css';

const formatDate = (date: string) => new Intl.DateTimeFormat('en-US', {
  month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC',
}).format(new Date(`${date}T00:00:00Z`));
export const metadata = {
  title: 'Assistant Operations Research',
  description: 'Sourced research about role design, operating controls, and staffing decisions.',
  alternates: { canonical: '/research' },
};
const newestFirst = [...researchPosts].sort((a, b) => b.published.localeCompare(a.published) || b.slug.localeCompare(a.slug));

export default function Research() {
  return <>
    <Header />
    <main id="main-content" className="fleet-main"><div dangerouslySetInnerHTML={{__html:"<div style=\"margin:32px auto;max-width:1080px;padding:0 5%\"><a href=\"/research/inbox-delegation-on-the-job-training-study\" style=\"display:flex;align-items:center;flex-wrap:wrap;gap:24px;color:rgb(11, 23, 42);padding:20px;background:white;border:1px solid #d6dce0;text-decoration:none\"><img src=\"/field-research/inbox-delegation-on-the-job-training-study.webp\" alt=\"\" width=\"1200\" height=\"630\" style=\"width:min(100%,300px);height:auto;margin:0\"><span style=\"flex:1 1 240px;display:grid;gap:10px\"><b style=\"font-size:12px;line-height:1.4;letter-spacing:.1em\">30 DECEMBER 2026 &nbsp; / &nbsp; RESEARCH</b><strong style=\"font-family:Newsreader, Georgia, serif;font-size:clamp(22px,3vw,32px);line-height:1.22\">Admin support training: 31.3% cite over 3 months of on-the-job training</strong><span>Read the study &rarr;</span></span></a></div><div style=\"margin:32px auto;max-width:1080px;padding:0 5%\"><a href=\"/research/office-coordination-workload-study-2026\" style=\"display:flex;align-items:center;flex-wrap:wrap;gap:24px;color:rgb(11, 23, 42);padding:20px;background:white;border:1px solid #d6dce0;text-decoration:none\"><img src=\"/field-research/office-coordination-workload-study-2026.webp\" alt=\"\" width=\"1200\" height=\"630\" style=\"width:min(100%,300px);height:auto;margin:0\"><span style=\"flex:1 1 240px;display:grid;gap:10px\"><b style=\"font-size:12px;line-height:1.4;letter-spacing:.1em\">29 DECEMBER 2026 &nbsp; / &nbsp; RESEARCH</b><strong style=\"font-family:'Cabinet Grotesk', sans-serif;font-size:clamp(22px,3vw,32px);line-height:1.22\">Office coordination: 78.7% of office assistants meet face to face daily</strong><span>Read the study &rarr;</span></span></a></div><div style=\"margin:32px auto;max-width:1080px;padding:0 5%\"><a href=\"/research/what-can-a-business-owner-delegate-first-study\" style=\"display:flex;align-items:center;flex-wrap:wrap;gap:24px;color:rgb(11, 23, 42);padding:20px;background:white;border:1px solid #d6dce0;text-decoration:none\"><img src=\"/study-heroes/what-can-a-business-owner-delegate-first-study.webp\" alt=\"\" width=\"1200\" height=\"630\" style=\"width:min(100%,300px);height:auto;margin:0\"><span style=\"flex:1 1 240px;display:grid;gap:10px\"><b style=\"font-size:12px;line-height:1.4;letter-spacing:.1em\">DECEMBER 2026 &nbsp; / &nbsp; RESEARCH</b><strong style=\"font-family:'Cabinet Grotesk', sans-serif;font-size:clamp(22px,3vw,32px);line-height:1.22\">What can a business owner delegate first?</strong><span>Read the study &rarr;</span></span></a></div><div style=\"margin:32px auto;max-width:1080px;padding:0 5%\"><a href=\"/research/virtual-assistant-services-for-entrepreneurs\" style=\"display:flex;align-items:center;flex-wrap:wrap;gap:24px;color:rgb(11, 23, 42);padding:20px;background:white;border:1px solid #d6dce0;text-decoration:none\"><img src=\"/rs-data/virtual-assistant-services-for-entrepreneurs.webp\" alt=\"\" width=\"1200\" height=\"630\" style=\"width:min(100%,300px);height:auto;margin:0\"><span style=\"flex:1 1 240px;display:grid;gap:10px\"><b style=\"font-size:12px;line-height:1.4;letter-spacing:.1em\">DECEMBER 2026 &nbsp; / &nbsp; RESEARCH</b><strong style=\"font-family:'Cabinet Grotesk', sans-serif;font-size:clamp(22px,3vw,32px);line-height:1.22\">Support for entrepreneurs: How long do leads wait?</strong><span>Read the study &rarr;</span></span></a></div>"}}/><div dangerouslySetInnerHTML={{__html:"<div style=\"margin:32px auto;max-width:1080px;padding:0 5%\"><a href=\"/research/measuring-virtual-assistant-productivity\" style=\"display:flex;align-items:center;flex-wrap:wrap;gap:24px;color:rgb(36, 43, 38);padding:20px;background:white;border:1px solid #d6dce0;text-decoration:none\"><img src=\"/rs-data/measuring-virtual-assistant-productivity.webp\" alt=\"\" width=\"1200\" height=\"630\" style=\"width:min(100%,300px);height:auto;margin:0\"><span style=\"flex:1 1 240px;display:grid;gap:10px\"><b style=\"font-size:12px;line-height:1.4;letter-spacing:.1em\">DECEMBER 2026 &nbsp; / &nbsp; RESEARCH</b><strong style=\"font-family:'Cabinet Grotesk', sans-serif;font-size:clamp(22px,3vw,32px);line-height:1.22\">What virtual assistant jobs say about tracking work</strong><span>Read the study &rarr;</span></span></a></div>"}} />
      <section className={styles.hero}>
        <div className={`container ${styles.heroGrid}`}>
          <div><p className="eyebrow">Research library</p><h1>Evidence for planning distributed support teams</h1><p>Sourced analysis for designing clear work, access boundaries, review routines, and evidence trails. Each record identifies its topic and latest public update.</p></div>
          <div className={styles.heroMedia}><Image src={indexImages.research.url} alt={indexImages.research.alt} fill priority sizes="(max-width: 720px) 100vw, 50vw" /></div>
        </div>
      </section>
      <section className={styles.library} aria-labelledby="research-library-heading">
        <div className="container">
          <header className={styles.libraryHeader}><h2 id="research-library-heading">Latest evidence reviews</h2><p>Browse by research cluster, publication date, and subject. Topic matching selects relevant imagery from the approved research library and preserves article-specific images where supplied.</p></header>
          <div className={styles.grid}>{newestFirst.map(post => {
            const image = resolveResearchImage(post);
            return <a className={styles.card} href={`/research/${post.slug}`} key={post.slug}>
              <div className={styles.cardMedia}><Image src={image.url} alt={image.alt} fill sizes="(max-width: 720px) 100vw, (max-width: 960px) 50vw, 33vw" /></div>
              <div className={styles.cardBody}>
                <p className={styles.cardMeta}><span>{post.cluster}</span><time dateTime={post.updated}>{post.updated !== post.published ? `Updated ${formatDate(post.updated)}` : `Published ${formatDate(post.published)}`}</time></p>
                <h2>{post.title}</h2><p>{post.excerpt}</p><span className={styles.cardCta}>Read the evidence →</span>
              </div>
            </a>;
          })}</div>
        </div>
      </section>
    </main>
    <Footer />
  </>;
}
