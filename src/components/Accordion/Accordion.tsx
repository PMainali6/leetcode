import { useState } from "react";
import "./accordion.css";
export type AccordionStateType = {
  [key: string]: boolean;
};

export type SolutionItem = {
  title: string;
  id: string;
  desc: string;
  solution: () => void;
};

type AccordionType = {
  list: SolutionItem[];
  heading: string;
};
export const Accordion = ({ list, heading }: AccordionType) => {
  const [accordionState, setAccordionState] = useState<AccordionStateType>(() =>
    list.reduce((acc, item) => {
      acc = {
        ...acc,
        [item.id]: false,
      };

      return acc;
    }, {}),
  );
  const handleAccordionClick = (id: string) => {
    const newState = { ...accordionState };
    newState[id] = !accordionState[id];
    setAccordionState(newState);
  };
  return (
    <section>
      <h2>{heading}</h2>
      <ul>
        {list.map((item) => (
          <li key={item.id}>
            <button onClick={() => handleAccordionClick(item.id)}>{item.title}</button>
            {accordionState[item.id] && (
              <section className="accordion-content">
                <button className="run-btn" onClick={item.solution}>
                  Run
                </button>
                <article>
                  <pre>
                    <code>{item.desc}</code>
                  </pre>
                </article>
              </section>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
};
