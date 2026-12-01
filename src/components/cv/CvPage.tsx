import type { CSSProperties, ReactNode } from "react";
import { Globe, Github, Linkedin, Mail, MapPin, Phone, User } from "lucide-react";
import { cvSectionLabels, cvTemplates, safeCvUrl, type CvData, type CvSection, type CvSectionId, type CvTemplate } from "@/lib/cv";

/**
 * Real, editable recreations of the uploaded templates. Each template keeps its OWN
 * original palette and type (not Beacon's theme), so colors live here as template data.
 */
export const A4_WIDTH = 794;
export const A4_HEIGHT = 1123;

type Props = { data: CvData; templateId: string; showPhoto: boolean };
const lines = (s: string) => s.split("\n").map((l) => l.trim()).filter(Boolean);
const short = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
const listIds: CvSectionId[] = ["skills", "languages", "additional"];

type Look = { title: string; meta: string; text: string; bullet?: string; link: string; size?: number };

function Body({ s, look }: { s: CvSection; look: Look }) {
  const fs = look.size ?? 12.5;
  if (s.id === "summary") return <p style={{ color: look.text, fontSize: fs, lineHeight: 1.6, textAlign: "justify" }}>{s.entries.map((e) => e.detail || e.title).join(" ")}</p>;
  if (s.id === "coursework") return <p style={{ color: look.text, fontSize: fs, lineHeight: 1.6 }}>{s.entries.map((e) => [e.title, e.detail].filter(Boolean).join(" — ")).join(" · ")}</p>;
  if (listIds.includes(s.id))
    return (
      <ul style={{ color: look.text, fontSize: fs, lineHeight: 1.55, listStyle: "none", padding: 0, margin: 0 }}>
        {s.entries.map((e) => (
          <li key={e.id} style={{ display: "flex", gap: 6, marginBottom: 3 }}>
            <span style={{ color: look.bullet ?? look.text }}>•</span>
            <span>{e.title && <b style={{ color: look.title }}>{e.title}{e.detail ? ": " : ""}</b>}{e.detail}</span>
          </li>
        ))}
      </ul>
    );
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      {s.entries.map((e) => {
        const url = safeCvUrl(e.url);
        return (
          <div key={e.id} style={{ breakInside: "avoid" }}>
            <div style={{ display: "flex", justifyContent: "space-between", gap: 8, alignItems: "baseline" }}>
              <b style={{ color: look.title, fontSize: fs + 1 }}>{e.title}</b>
              {e.dates && <span style={{ color: look.meta, fontSize: fs - 1, whiteSpace: "nowrap", fontWeight: 600 }}>{e.dates}</span>}
            </div>
            {e.organization && <div style={{ color: look.meta, fontSize: fs, fontWeight: 600 }}>{e.organization}</div>}
            {e.detail && (
              <ul style={{ color: look.text, fontSize: fs, lineHeight: 1.5, margin: "3px 0 0", paddingInlineStart: 16 }}>
                {lines(e.detail).map((l, i) => <li key={i}>{l}</li>)}
              </ul>
            )}
            {url && <span style={{ color: look.link, fontSize: fs - 1, fontWeight: 600 }}>{short(url)}</span>}
          </div>
        );
      })}
    </div>
  );
}

function contacts(data: CvData) {
  const p = data.personal;
  return [
    p.phone && { icon: Phone, text: p.phone },
    p.email && { icon: Mail, text: p.email },
    p.location && { icon: MapPin, text: p.location },
    p.website && { icon: Globe, text: short(p.website) },
    p.github && { icon: Github, text: short(p.github) },
    p.linkedin && { icon: Linkedin, text: short(p.linkedin) },
  ].filter(Boolean) as { icon: typeof Phone; text: string }[];
}

function Photo({ src, size, ring, radius = "50%", bg = "#d9d9d9" }: { src: string; size: number; ring?: string; radius?: string; bg?: string }) {
  const style: CSSProperties = { width: size, height: size, borderRadius: radius, objectFit: "cover", border: ring ? `6px solid ${ring}` : undefined, background: bg, flexShrink: 0 };
  return src ? <img src={src} alt="" style={style} /> : <div style={{ ...style, display: "grid", placeItems: "center", color: "#8a8a8a" }}><User size={size / 2.6} /></div>;
}

function split(data: CvData, t: CvTemplate) {
  const vis = data.sections.filter((s) => s.visible && s.entries.length);
  return { side: vis.filter((s) => t.sidebar.includes(s.id)), main: vis.filter((s) => !t.sidebar.includes(s.id)), all: vis };
}

export function CvPage({ data, templateId, showPhoto }: Props) {
  const t = cvTemplates.find((x) => x.id === templateId) ?? cvTemplates[0]!;
  const ar = data.language === "ar";
  const L = cvSectionLabels[data.language];
  const p = data.personal;
  const photo = showPhoto && t.photo;
  const { side, main, all } = split(data, t);
  const name = p.name || (ar ? "اسمك هنا" : "Your Name");
  const latin = (f: string) => (ar ? `'Cairo', ${f}` : f);
  const base: CSSProperties = { width: A4_WIDTH, minHeight: A4_HEIGHT, position: "relative", overflow: "hidden", boxSizing: "border-box", textAlign: "start" };
  const c = contacts(data);
  let inner: ReactNode;

  switch (t.id) {
    case "ember": {
      const H = ({ children, light }: { children: ReactNode; light?: boolean }) => <h3 style={{ color: light ? "#FFB95C" : "#150601", fontWeight: 800, fontSize: 17, textTransform: "uppercase", borderBottom: `1.5px solid ${light ? "#FFB95C" : "#150601"}`, paddingBottom: 4, margin: "0 0 9px" }}>{children}</h3>;
      inner = (
        <div style={{ ...base, background: "#FDF9F6", fontFamily: latin("'Source Sans 3', sans-serif"), display: "flex" }}>
          <svg viewBox="0 0 794 200" style={{ position: "absolute", top: 0, insetInline: 0, width: "100%", transform: ar ? "scaleX(-1)" : undefined }} aria-hidden>
            <path d="M0 0H794V60C640 140 520 20 360 40C230 55 150 10 0 30Z" fill="#150601" /><path d="M200 0C320 70 470 0 600 70C680 110 740 90 794 60V75C730 120 660 120 590 85C470 25 330 85 200 0Z" fill="#FF9A47" /><path d="M260 0C380 50 500 -5 620 50C690 85 750 70 794 40V50C740 90 680 95 615 62C490 10 380 60 260 0Z" fill="#FFB95C" />
          </svg>
          <svg viewBox="0 0 794 120" style={{ position: "absolute", bottom: 0, insetInline: 0, width: "100%", transform: ar ? "scaleX(-1)" : undefined }} aria-hidden>
            <path d="M0 120V40C120 100 300 20 460 80C600 130 700 60 794 90V120Z" fill="#150601" /><path d="M0 55C140 110 300 40 460 95C560 125 680 85 794 100V110C690 95 570 135 455 105C300 55 150 120 0 70Z" fill="#FF9A47" />
          </svg>
          <div style={{ flex: 1, padding: ar ? "130px 48px 120px 32px" : "130px 32px 120px 48px", position: "relative" }}>
            <h1 style={{ fontFamily: ar ? "'Cairo'" : "'League Spartan', sans-serif", fontWeight: 800, fontSize: 38, lineHeight: 1, color: "#150601", textTransform: "uppercase", margin: 0 }}>{name}</h1>
            <p style={{ color: "#FF9A47", fontWeight: 800, fontSize: 19, textTransform: "uppercase", margin: "4px 0 34px" }}>{p.role}</p>
            {main.map((s) => <section key={s.id} style={{ marginBottom: 22 }}><H>{L[s.id]}</H><Body s={s} look={{ title: "#150601", meta: "#150601", text: "#3a2a24", link: "#c96a1d" }} /></section>)}
          </div>
          <div style={{ width: 262, background: "#150601", color: "#fff", padding: "70px 26px 120px", position: "relative" }}>
            {photo && <div style={{ display: "flex", justifyContent: "center", marginBottom: 28 }}><Photo src={p.photo} size={170} ring="#FF9A47" /></div>}
            {!photo && <div style={{ height: 60 }} />}
            {side.map((s) => <section key={s.id} style={{ marginBottom: 22 }}><H light>{L[s.id]}</H><Body s={s} look={{ title: "#fff", meta: "#ffd9ad", text: "#f4ece7", bullet: "#FFB95C", link: "#FFB95C", size: 12 }} /></section>)}
            {c.length > 0 && <section><H light>{ar ? "التواصل" : "Contact"}</H>{c.map((x, i) => <div key={i} style={{ display: "flex", gap: 8, alignItems: "center", fontSize: 12, marginBottom: 6, overflowWrap: "anywhere" }}><x.icon size={13} color="#FFB95C" />{x.text}</div>)}</section>}
          </div>
        </div>
      );
      break;
    }
    case "counsel": {
      const H = ({ children, light }: { children: ReactNode; light?: boolean }) => <h3 style={{ display: "flex", alignItems: "center", gap: 8, color: light ? "#fff" : "#3E3A37", fontWeight: 700, fontSize: 18, margin: "0 0 10px", paddingBottom: light ? 6 : 0, borderBottom: light ? "2px solid #B48869" : undefined }}>{!light && <span style={{ width: 20, height: 20, borderRadius: 99, background: "#B48869", display: "inline-block" }} />}{children}</h3>;
      inner = (
        <div style={{ ...base, background: "#fff", fontFamily: "'Tajawal', 'Cairo', sans-serif", display: "flex" }}>
          <div style={{ flex: 1, padding: "52px 40px" }}>
            <h1 style={{ fontSize: 40, fontWeight: 800, color: "#3E3A37", margin: 0, lineHeight: 1.15 }}>{name}</h1>
            <p style={{ color: "#B48869", fontWeight: 700, fontSize: 21, margin: "2px 0 30px" }}>{p.role}</p>
            {main.map((s) => <section key={s.id} style={{ marginBottom: 22 }}><H>{L[s.id]}</H><Body s={s} look={{ title: "#3E3A37", meta: "#B68561", text: "#404040", link: "#B68561" }} /></section>)}
          </div>
          <div style={{ width: 265, background: "#3E3A37", color: "#fff", padding: "40px 24px" }}>
            {photo && <div style={{ display: "flex", justifyContent: "center", marginBottom: 26 }}><Photo src={p.photo} size={160} ring="#B48869" /></div>}
            {c.length > 0 && <section style={{ marginBottom: 24 }}><H light>{ar ? "معلومات التواصل" : "Contact"}</H>{c.map((x, i) => <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8, border: "1px solid #fff", borderRadius: 99, padding: "3px 4px 3px 12px", fontSize: 11, marginBottom: 7, overflowWrap: "anywhere" }}><span>{x.text}</span><span style={{ background: "#B48869", borderRadius: 99, width: 20, height: 20, display: "grid", placeItems: "center", flexShrink: 0 }}><x.icon size={11} /></span></div>)}</section>}
            {side.map((s) => <section key={s.id} style={{ marginBottom: 22 }}><H light>{L[s.id]}</H><Body s={s} look={{ title: "#fff", meta: "#d8c4b4", text: "#eae6e2", bullet: "#B48869", link: "#e2b896", size: 12 }} /></section>)}
          </div>
        </div>
      );
      break;
    }
    case "lilac": {
      const H = ({ children }: { children: ReactNode }) => <h3 style={{ color: "#5C5FA2", fontWeight: 800, fontSize: 22, margin: "0 0 8px" }}>{children}:</h3>;
      inner = (
        <div style={{ ...base, background: "#fff", fontFamily: "'Cairo', sans-serif" }}>
          <div style={{ position: "absolute", width: 420, height: 420, borderRadius: "50%", background: "#D2D4FB", top: -150, insetInlineEnd: -90 }} />
          <div style={{ position: "absolute", width: 520, height: 520, borderRadius: "50%", background: "#eef0ff", top: 430, insetInlineStart: -330 }} />
          <div style={{ position: "relative", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 24, padding: "40px 56px 26px" }}>
            <div>
              <h1 style={{ color: "#5C5FA2", fontWeight: 800, fontSize: 46, margin: 0, lineHeight: 1.1 }}>{name}</h1>
              <p style={{ color: "#515160", fontSize: 22, margin: "4px 0 0" }}>{p.role}</p>
            </div>
            {photo && <Photo src={p.photo} size={160} radius="4px" bg="#c9cbf0" />}
          </div>
          {c.length > 0 && <div style={{ position: "relative", background: "#D2D4FB", display: "flex", flexWrap: "wrap", justifyContent: "space-around", gap: 12, padding: "10px 40px", color: "#515160", fontSize: 12, fontWeight: 700 }}>{c.map((x, i) => <span key={i} style={{ display: "flex", gap: 6, alignItems: "center" }}><x.icon size={14} color="#5C5FA2" />{x.text}</span>)}</div>}
          <div style={{ position: "relative", padding: "28px 56px" }}>
            {all.map((s) => <section key={s.id} style={{ marginBottom: 20 }}><H>{L[s.id]}</H>{s.id === "languages" ? s.entries.map((e, i) => <div key={e.id} style={{ display: "flex", alignItems: "center", gap: 14, color: "#515160", fontSize: 14, marginBottom: 6 }}><span style={{ minWidth: 90 }}>• {e.title}</span><span style={{ width: 130, height: 7, borderRadius: 9, background: "#D2D4FB", position: "relative" }}><span style={{ position: "absolute", insetBlock: 0, insetInlineStart: 0, width: i === 0 ? "100%" : "75%", background: "#5C5FA2", borderRadius: 9 }} /></span><span style={{ fontSize: 12 }}>{e.detail}</span></div>) : <Body s={s} look={{ title: "#515160", meta: "#5C5FA2", text: "#515160", bullet: "#5C5FA2", link: "#5C5FA2", size: 13.5 }} />}</section>)}
          </div>
        </div>
      );
      break;
    }
    case "essential": {
      const H = ({ children }: { children: ReactNode }) => <h3 style={{ color: "#1E1E1E", fontWeight: 600, fontSize: 15, textTransform: "uppercase", borderBottom: "1px solid #1E1E1E", paddingBottom: 3, margin: "0 0 8px" }}>{children}</h3>;
      inner = (
        <div style={{ ...base, background: "#fff", fontFamily: latin("'Montserrat', sans-serif"), color: "#1E1E1E", padding: "60px 56px" }}>
          <h1 style={{ fontSize: 34, fontWeight: 600, margin: 0, textTransform: "uppercase" }}>{name}</h1>
          <p style={{ fontSize: 20, fontWeight: 500, margin: "0 0 6px", textTransform: "uppercase", borderBottom: "2px solid #1E1E1E", paddingBottom: 6 }}>{p.role}</p>
          <p style={{ fontSize: 11.5, margin: "0 0 26px" }}>{c.map((x) => x.text).join("  |  ")}</p>
          {all.map((s) => <section key={s.id} style={{ marginBottom: 20 }}><H>{L[s.id]}</H><Body s={s} look={{ title: "#1E1E1E", meta: "#26332A", text: "#2b2b2b", link: "#26332A", size: 11.5 }} /></section>)}
        </div>
      );
      break;
    }
    case "editorial": {
      const H = ({ children }: { children: ReactNode }) => <h3 style={{ color: "#4D4D4F", fontWeight: 700, fontSize: 18, borderBottom: "1px solid #A6A6A6", paddingBottom: 5, margin: "0 0 12px" }}>{children}</h3>;
      const look: Look = { title: "#000", meta: "#545454", text: "#4D4D4F", link: "#000", size: 11.5 };
      inner = (
        <div style={{ ...base, background: "#fff", fontFamily: latin("'Montserrat', sans-serif"), padding: "70px 44px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "210px 1fr", gap: 40, marginBottom: 54 }}>
            <h1 style={{ fontWeight: 900, fontSize: 34, color: "#4D4D4F", textTransform: "uppercase", lineHeight: 1, margin: 0 }}>{name}</h1>
            <div><p style={{ color: "#A6A6A6", fontSize: 17, letterSpacing: 1, textTransform: "uppercase", margin: "0 0 12px" }}>{p.role}</p>{c.map((x, i) => <div key={i} style={{ fontSize: 12, color: "#4D4D4F", lineHeight: 1.6 }}>{x.text}</div>)}</div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "210px 1fr", gap: 40 }}>
            <div>{side.map((s) => <section key={s.id} style={{ marginBottom: 30 }}><H>{L[s.id]}</H><Body s={s} look={{ ...look, size: 11.5 }} /></section>)}</div>
            <div>{main.map((s) => <section key={s.id} style={{ marginBottom: 30 }}><H>{L[s.id]}</H><div style={{ borderInlineStart: "0", }}><Body s={s} look={look} /></div></section>)}</div>
          </div>
        </div>
      );
      break;
    }
    case "technical": {
      const H = ({ children }: { children: ReactNode }) => <h3 style={{ fontWeight: 700, fontSize: 13.5, textTransform: "uppercase", borderBottom: "1px solid #1E1E1E", padding: "0 14px 3px", margin: "0 0 8px" }}>{children}</h3>;
      inner = (
        <div style={{ ...base, background: "#fff", fontFamily: latin("Arial, 'Helvetica Neue', sans-serif"), color: "#1E1E1E", padding: "56px 60px" }}>
          <h1 style={{ textAlign: "center", fontWeight: 800, fontSize: 32, margin: 0, textTransform: "uppercase" }}>{name}</h1>
          <p style={{ textAlign: "center", fontWeight: 700, fontSize: 18, margin: "2px 0 6px", textTransform: "uppercase", borderBottom: "1px solid #1E1E1E", paddingBottom: 6 }}>{p.role}</p>
          <p style={{ textAlign: "center", fontSize: 11.5, margin: "0 0 18px", borderBottom: "1px solid #1E1E1E", paddingBottom: 6 }}>{c.map((x) => x.text).join(" | ")}</p>
          {all.map((s) => <section key={s.id} style={{ marginBottom: 18 }}>{s.id !== "summary" && <H>{L[s.id]}</H>}<div style={{ paddingInline: 14 }}><Body s={s} look={{ title: "#000", meta: "#1E1E1E", text: "#1E1E1E", link: "#000", size: 11.5 }} /></div></section>)}
        </div>
      );
      break;
    }
    case "slate": {
      const H = ({ children, light }: { children: ReactNode; light?: boolean }) => <h3 style={{ fontFamily: "'Poppins', 'Cairo', sans-serif", fontWeight: 700, fontSize: 19, color: light ? "#fff" : "#241D19", borderBottom: `1.5px solid ${light ? "#8b93a6" : "#3D3D3D"}`, paddingBottom: 5, margin: "0 0 11px" }}>{children}</h3>;
      inner = (
        <div style={{ ...base, background: "#fff", fontFamily: latin("'Poppins', sans-serif"), display: "flex" }}>
          <div style={{ width: 280, background: "#323B4C", color: "#fff", padding: "40px 28px" }}>
            {photo && <div style={{ display: "flex", justifyContent: "center", marginBottom: 30 }}><Photo src={p.photo} size={180} ring="#4a5672" /></div>}
            {c.length > 0 && <section style={{ marginBottom: 24 }}><H light>{ar ? "التواصل" : "Contact"}</H>{c.map((x, i) => <div key={i} style={{ display: "flex", gap: 10, alignItems: "center", fontSize: 11.5, marginBottom: 7, overflowWrap: "anywhere" }}><x.icon size={13} />{x.text}</div>)}</section>}
            {side.map((s) => <section key={s.id} style={{ marginBottom: 22 }}><H light>{L[s.id]}</H><Body s={s} look={{ title: "#fff", meta: "#d5d9e3", text: "#e8eaf0", link: "#cdd6ee", size: 11.5 }} /></section>)}
          </div>
          <div style={{ flex: 1, padding: "60px 38px" }}>
            <h1 style={{ fontFamily: ar ? "'Cairo'" : "'League Spartan', sans-serif", fontWeight: 800, fontSize: 50, color: "#241D19", lineHeight: 1, margin: 0 }}>{name}</h1>
            <p style={{ fontSize: 20, color: "#464A4E", letterSpacing: 1, margin: "4px 0 44px" }}>{p.role}</p>
            {main.map((s) => <section key={s.id} style={{ marginBottom: 24 }}><H>{L[s.id]}</H><Body s={s} look={{ title: "#3D3D3D", meta: "#737373", text: "#464A4E", link: "#323B4C", size: 11.5 }} /></section>)}
          </div>
        </div>
      );
      break;
    }
    default: {
      const H = ({ children }: { children: ReactNode }) => <h3 style={{ display: "flex", alignItems: "center", gap: 8, fontFamily: "'Cairo', sans-serif", fontWeight: 800, fontSize: 21, color: "#151920", margin: "0 0 10px" }}>{children}<span style={{ flex: 1, height: 0 }} /><span style={{ width: 8, height: 8, borderRadius: 9, background: "#FF914D" }} /></h3>;
      const Pill = ({ children }: { children: ReactNode }) => <h3 style={{ background: "#FF914D", color: "#fff", fontWeight: 800, fontSize: 19, borderRadius: ar ? "0 99px 99px 0" : "99px 0 0 99px", padding: "3px 16px", margin: "0 -24px 12px 0", marginInlineEnd: -24, marginInlineStart: 0 }}>{children}</h3>;
      inner = (
        <div style={{ ...base, background: "#fff", fontFamily: "'Cairo', sans-serif" }}>
          <div style={{ background: "#E2E1DF", height: 175, position: "relative", display: "flex", alignItems: "center", padding: "0 44px", gap: 24, justifyContent: "space-between" }}>
            <div><h1 style={{ fontFamily: "'Cairo'", fontWeight: 800, fontSize: 44, color: "#FF914D", margin: 0, lineHeight: 1.1 }}>{name}</h1><p style={{ fontSize: 24, color: "#151920", margin: 0 }}>{p.role}</p></div>
            {photo && <div style={{ marginTop: 60 }}><Photo src={p.photo} size={190} ring="#FF914D" /></div>}
            <div style={{ position: "absolute", bottom: -4, insetInlineStart: 0, width: "62%", height: 2, background: "#FF914D" }} />
          </div>
          <div style={{ display: "flex" }}>
            <div style={{ flex: 1, padding: "44px 40px", borderInlineEnd: "0" }}>{main.map((s) => <section key={s.id} style={{ marginBottom: 22, borderInlineEnd: "2px solid #FF914D", paddingInlineEnd: 14 }}><H>{L[s.id]}</H><Body s={s} look={{ title: "#151920", meta: "#333132", text: "#333132", bullet: "#FF914D", link: "#FF914D", size: 12.5 }} /></section>)}</div>
            <div style={{ width: 250, background: "#151920", color: "#fff", padding: "110px 24px 40px", minHeight: A4_HEIGHT - 175 }}>
              {side.map((s) => <section key={s.id} style={{ marginBottom: 24 }}><Pill>{L[s.id]}</Pill><Body s={s} look={{ title: "#fff", meta: "#ffc9a6", text: "#e9e9e9", bullet: "#FF914D", link: "#FF914D", size: 12 }} /></section>)}
              {c.length > 0 && <section><Pill>{ar ? "التواصل" : "Contact"}</Pill>{c.map((x, i) => <div key={i} style={{ display: "flex", gap: 8, alignItems: "center", fontSize: 11.5, marginBottom: 6, overflowWrap: "anywhere" }}><x.icon size={13} color="#FF914D" />{x.text}</div>)}</section>}
            </div>
          </div>
        </div>
      );
    }
  }
  return <div className="cv-page" dir={ar ? "rtl" : "ltr"} lang={data.language} style={{ boxShadow: "0 10px 40px -12px rgb(0 0 0 / .25)", background: "#fff" }}>{inner}</div>;
}
