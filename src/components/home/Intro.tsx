import { Container } from "../layout/Container";

const principles = [
  {
    title: "Start with the data",
    text: "Before the interface, I want to know where the data comes from, who maintains it and what happens when it is late or wrong.",
  },
  {
    title: "Configure, don’t rebuild",
    text: "If editors will ask for a tenth questionnaire, the answer should be a form in the CMS, not another release.",
  },
  {
    title: "Design the unhappy path",
    text: "Empty, slow and failed states get the same care as the happy one. They are what people actually meet.",
  },
  {
    title: "Small, boring, well named",
    text: "Plain pieces that fit together beat clever ones. The next person to open the code is usually me, six months on.",
  },
];

export function Intro() {
  return (
    <section
      id="approach"
      aria-labelledby="approach-heading"
      className="border-b border-[var(--color-border)] py-16 md:py-24 lg:py-28"
    >
      <Container>
        <div className="grid grid-cols-1 gap-y-10 lg:grid-cols-12 lg:gap-x-12">
          <p
            id="approach-heading"
            className="font-mono text-[11px] uppercase tracking-[0.06em] text-[var(--color-text-secondary)] lg:col-span-3"
          >
            Approach
          </p>

          <div className="lg:col-span-9">
            <p className="max-w-[40ch] text-balance text-[clamp(1.6rem,3vw,2.75rem)] font-medium leading-[1.08] tracking-[-0.035em] text-[var(--color-text)]">
              I’m Helgi, a product engineer in Reykjavík. I like the part of a product between a messy source of truth and
              a person trying to get something done.
            </p>
            <p className="mt-6 max-w-[40rem] text-[15px] leading-[1.65] text-[var(--color-text-secondary)] md:text-[17px]">
              Most of my work is ticketing feeds, market data, CMS content and health questionnaires turned into
              interfaces that stay fast, readable and easy to maintain. I build the simplest thing that can be configured
              rather than rebuilt, then spend the saved time on the details people notice.
            </p>

            <ul className="mt-12 grid grid-cols-1 gap-x-12 gap-y-8 border-t border-[var(--color-border)] pt-8 md:grid-cols-2">
              {principles.map((item) => (
                <li key={item.title}>
                  <p className="text-[17px] font-medium tracking-[-0.02em] text-[var(--color-text)]">{item.title}</p>
                  <p className="mt-2 max-w-[32rem] text-[15px] leading-[1.6] text-[var(--color-text-secondary)]">
                    {item.text}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
