import SiteHeader from "@/components/SiteHeader";
import { getContent, metaLine, mmss, whatsappLink } from "@/lib/content";
import type { Current } from "@/lib/site";

/** The header with what its menus show (featured film, latest mix) filled in from the dashboard. */
export async function Header({ current, overlay = true }: { current?: Current; overlay?: boolean }) {
  const { films, mixes, contact } = await getContent();
  const f = films.find((x) => x.featured) ?? films[0];
  const m = mixes.find((x) => x.audio_url);
  return (
    <SiteHeader
      current={current}
      overlay={overlay}
      whatsapp={whatsappLink(contact.phone, "Hi Tru Studio, I'd like to talk about a film.")}
      instagram={contact.instagram}
      featured={f ? { title: f.title, meta: metaLine(f), poster: f.poster_url, href: `/work?film=${encodeURIComponent(f.id)}` } : null}
      mix={m ? { title: m.title, meta: [m.mood, mmss(m.duration_sec)].filter(Boolean).join(" · ") } : null}
    />
  );
}
