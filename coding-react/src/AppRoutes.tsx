import { Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import { easy_problems } from "./problems";

export default function AppRoutes() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <Routes>
        <Route path="/" element={<Home />} />
        {easy_problems.map((problem) => {
          const Component = problem.component;
          return (
            <Route
              key={problem.link}
              path={problem.link}
              element={<Component />}
            ></Route>
          );
        })}
      </Routes>
    </Suspense>
  );
}
