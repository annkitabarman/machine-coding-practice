import { useState } from "react";

const menu_items = [
  {
    id: 1,
    question: "Can I return it?",
    answer: "Keep the receipt and contact support.",
  },
  {
    id: 2,
    question: "When will it arrive?",
    answer: "Delivery takes three working days.",
  },
  {
    id: 3,
    question: "How can I pay?",
    answer: "Cards and UPI are accepted.",
  },
];

export default function AccordionPage() {
  const [openItemsMultiple, setOpenItemsMultiple] = useState<Set<number>>(
    new Set(),
  );
  const [openItem, setOpenItem] = useState<number>(0);

  function toggleItemsMultiple(index: number) {
    setOpenItemsMultiple((prev) => {
      const updated = new Set(prev);
      if (updated.has(index)) {
        updated.delete(index);
      } else {
        updated.add(index);
      }

      return updated;
    });
  }

  function toggleSingleItem(index: number) {
    if (openItem === index) setOpenItem(0);
    else setOpenItem(index);
  }

  function handleKeyDown(
    e: React.KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) {
    const buttons = e.currentTarget
      .closest("section")
      ?.parentElement?.querySelectorAll("button");

    if (!buttons) return;

    let nextIndex = index;

    switch (e.key) {
      case "ArrowRight":
        nextIndex = (index + 1) % buttons.length;
        break;

      case "ArrowLeft":
        nextIndex = (index - 1 + buttons.length) % buttons.length;
        break;

      case "Home":
        nextIndex = 0;
        break;

      case "End":
        nextIndex = buttons.length - 1;
        break;

      default:
        return;
    }

    e.preventDefault();
    buttons[nextIndex].focus();
  }

  return (
    <>
      <main>
        <span>
          Build a reusable accordion for an FAQ. Clicking a heading opens or
          closes its answer. Support either one open answer or several, let a
          parent control the open items, and make the headings work with the
          keyboard.
        </span>

        <h1 className="mt-4">Multiple open</h1>
        <div className=" flex flex-wrap justify-between items-start gap-4">
          {menu_items.map((item, index) => {
            const isOpen = openItemsMultiple.has(item.id);
            return (
              <section
                key={item.question}
                className="flex flex-col flex-1 min-w-64 rounded-md border border-gray-300 bg-white overflow-hidden"
              >
                <button
                  onClick={() => toggleItemsMultiple(item.id)}
                  onKeyDown={(e) => handleKeyDown(e, index)}
                  aria-expanded={isOpen}
                  className="w-full flex justify-between items-center p-4 bg-green-400 text-left font-semibold cursor-pointer"
                >
                  {item.question}
                  <span>{isOpen ? "-" : "+"}</span>
                </button>

                {isOpen && (
                  <div
                    id={`panel-${item.id}-multiple`}
                    className="p-3 text-sm text-gray-700"
                  >
                    {item.answer}
                  </div>
                )}
              </section>
            );
          })}
        </div>

        <h1 className="mt-4">Single open</h1>
        <div className=" flex flex-wrap justify-between items-start gap-4">
          {menu_items.map((item, index) => {
            const isOpen = openItem === item.id;
            return (
              <section
                key={item.question}
                className="flex flex-col flex-1 min-w-64 rounded-md border border-gray-300 bg-white overflow-hidden"
              >
                <button
                  onClick={() => toggleSingleItem(item.id)}
                  onKeyDown={(e) => handleKeyDown(e, index)}
                  aria-expanded={isOpen}
                  className="w-full flex justify-between items-center p-4 bg-green-400 text-left font-semibold cursor-pointer"
                >
                  {item.question}
                  <span>{isOpen ? "-" : "+"}</span>
                </button>

                {isOpen && (
                  <div
                    id={`panel-${item.id}`}
                    className="p-3 text-sm text-gray-700"
                  >
                    {item.answer}
                  </div>
                )}
              </section>
            );
          })}
        </div>
      </main>
    </>
  );
}
