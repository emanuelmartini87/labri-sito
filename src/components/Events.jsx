import { useLanguage } from "@/i18n/LanguageContext";
import { eventText } from "@/i18n/events";

const images = import.meta.glob("../eventi/*.{[jJ][pP][gG],[jJ][pP][eE][gG],[pP][nN][gG],[wW][eE][bB][pP]}", {
  eager: true,
  query: "?url",
  import: "default",
});

const pdfs = import.meta.glob("../eventi/*.[pP][dD][fF]", {
  eager: true,
  query: "?url&no-inline",
  import: "default",
});

const posters = Object.entries({ ...images, ...pdfs }).map(([path, url]) => {
  const name = path.split("/").pop();
  const title = name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ").replace(/\s+/g, " ").trim();
  return { url, name, title: title || name };
}).sort((a, b) => a.title.localeCompare(b.title, "it", { numeric: true }));

export function Events() {
  const { lang } = useLanguage();
  const { title, empty, openPdf } = eventText[lang];
  return (
    <section id="eventi" aria-labelledby="eventi-title" className="scroll-mt-20 border-b border-border p-8 sm:p-14 lg:p-24">
      <h2 id="eventi-title" className="font-serif font-light tracking-tight text-4xl sm:text-5xl">{title}</h2>
      {posters.length === 0 ? (
        <p className="mt-6 text-muted-foreground">{empty}</p>
      ) : (
        <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {posters.map(({ name, title: caption, url }) => /\.pdf$/i.test(name) ? (
            <a key={name} href={url} className="flex flex-col justify-center items-start gap-3 border border-border bg-muted p-6 hover:text-primary focus-visible:outline-primary">
              <span className="break-words font-serif text-2xl">{caption}</span>
              <span className="underline">{openPdf}</span>
            </a>
          ) : (
            <a key={name} href={url} className="block min-w-0 hover:text-primary focus-visible:outline-primary">
              <figure>
                <img src={url} alt="" loading="lazy" className="aspect-[3/4] w-full object-contain bg-muted" />
                <figcaption className="mt-3 break-words font-serif text-2xl">{caption}</figcaption>
              </figure>
            </a>
          ))}
        </div>
      )}
    </section>
  );
}
