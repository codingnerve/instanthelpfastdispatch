import { Fragment } from "react";
import { EMAIL } from "@/lib/site";

type Props = { title: string; intro: string; sections: { title: string; body: string[] }[] };

export function LegalPage({ title, intro, sections }: Props) {
  return (
    <article className="wrap py-10 md:py-14">
      <h1 className="text-[clamp(2.2rem,1.5rem+2.9vw,3.75rem)] leading-[1.06] text-navy">{title}</h1>
      <p className="mt-6 max-w-[60ch] text-xl">{intro}</p>
      <p className="mt-8 max-w-[62ch] rounded-[5px] border-2 border-danger bg-white p-4">
        <strong>Draft.</strong> This page needs to be checked and completed before the site goes live. Parts in [square
        brackets] are still to be filled in.
      </p>
      {sections.map((section) => (
        <section key={section.title} className="mt-9 max-w-[66ch]">
          <h2 className="text-2xl text-navy">{section.title}</h2>
          {section.body.map((text) => (
            <p key={text} className="mt-4">
              {text.split(EMAIL).map((part, i) => (
                <Fragment key={i}>
                  {i > 0 && (
                    <a href={`mailto:${EMAIL}`} className="textlink font-bold wrap-anywhere">
                      {EMAIL}
                    </a>
                  )}
                  {part}
                </Fragment>
              ))}
            </p>
          ))}
        </section>
      ))}
    </article>
  );
}
