import { easy_problems } from "../problems";
import { Link } from "react-router-dom";

export default function Home() {
  const easy_count = easy_problems.length;
  return (
    <>
      <div className="bg-pink-300 min-h-dvh p-10">
        FRONTEND MACHINE CODING (REACT)
        <main className="bg-yellow-100 rounded-md mt-5 py-4 px-10 min-h-96">
          <section aria-labelledby="easy-problems">
            <h4>Easy · 01 to {String(easy_count).padStart(2, "0")}</h4>
            <ul className="list-disc pl-4 space-y-1 mt-2 text-sm">
              {easy_problems.map((problem) => (
                <li key={problem.link} className="underline">
                  <Link to={problem.link}>{problem.title}</Link>
                </li>
              ))}
            </ul>
          </section>
        </main>
      </div>
    </>
  );
}
