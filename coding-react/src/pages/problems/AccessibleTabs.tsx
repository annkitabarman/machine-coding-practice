import { useState } from "react";

const composers = [
  {
    name: "Maria Ahlefeldt",
    summary:
      "Maria Theresia Ahlefeldt (16 January 1755 - 20 December 1810) was a Danish, (originally German), composer. She is known as the first female composer in Denmark. Maria Theresia composed music for several ballets, operas, and plays of the royal theatre. She was given good critic as a composer and described as a “virkelig Tonekunstnerinde” ('a True Artist of Music').",
  },
  {
    name: "Carl Andersen",
    summary:
      "Carl Joachim Andersen (29 April 1847 - 7 May 1909) was a Danish flutist, conductor and composer born in Copenhagen, son of the flutist Christian Joachim Andersen. Both as a virtuoso and as composer of flute music, he is considered one of the best of his time. He was considered to be a tough leader and teacher and demanded as such a lot from his orchestras but through that style he reached a high level.",
  },
  {
    name: "Ida da Fonseca",
    summary:
      "Ida Henriette da Fonseca (July 27, 1802 - July 6, 1858) was a Danish opera singer and composer. Ida Henriette da Fonseca was the daughter of Abraham da Fonseca (1776-1849) and Marie Sofie Kiærskou (1784-1863). She and her sister Emilie da Fonseca were students of Giuseppe Siboni, choir master of the Opera in Copenhagen. She was given a place at the royal Opera alongside her sister the same year she debuted in 1827.",
  },
  {
    name: "Peter Müller",
    summary:
      "Peter Erasmus Lange-Müller (1 December 1850 - 26 February 1926) was a Danish composer and pianist. His compositional style was influenced by Danish folk music and by the work of Robert Schumann; Johannes Brahms; and his Danish countrymen, including J.P.E. Hartmann.",
  },
];

export default function AccessibleTabs() {
  const [openMenu, setOpenMenu] = useState<number>(0);

  function handleKeydown(
    e: React.KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) {
    let nextIndex = index;

    switch (e.key) {
      case "ArrowRight":
        nextIndex = (index + 1) % composers.length;
        break;

      case "ArrowLeft":
        nextIndex = (index - 1 + composers.length) % composers.length;
        break;

      case "Home":
        nextIndex = 0;
        break;

      case "End":
        nextIndex = composers.length - 1;
        break;

      default:
        return;
    }

    e.preventDefault();
    setOpenMenu(nextIndex); // remove this for manual activation
    document.getElementById(`tab-${nextIndex}`)?.focus();
  }

  return (
    <>
      <main>
        <h2 className="text-xl mb-4 font-semibold">Danish Composers</h2>
        <div
          role="tablist"
          aria-label="Danish Composers"
          className="flex gap-1 flex-wrap"
        >
          {composers.map((c, index) => {
            const isActive = index === openMenu;
            return (
              <button
                key={c.name}
                onClick={() => setOpenMenu(index)}
                id={`tab-${index}`}
                className={`cursor-pointer border-2 py-2 border-pink-500 border-b-0 px-4 rounded-t-md transition-colors ${isActive ? "bg-pink-200  font-semibold " : " hover:bg-pink-100"}`}
                type="button"
                role="tab"
                aria-controls={`panel-${index}`}
                aria-selected={isActive}
                tabIndex={isActive ? 0 : -1}
                onKeyDown={(e) => handleKeydown(e, index)}
              >
                {c.name}
              </button>
            );
          })}
        </div>
        <div
          id={`panel-${openMenu}`}
          role="tabpanel"
          aria-labelledby={`tab-${openMenu}`}
          tabIndex={0}
          className="rounded-b-md border border-pink-500 border-2  bg-pink-200 p-4"
        >
          {composers[openMenu].summary}
        </div>
      </main>
    </>
  );
}
