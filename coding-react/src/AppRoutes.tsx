import { Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import { easy_problems } from "./problems";
import Layout from "./Layout";

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        {easy_problems.map((problem) => {
          const Component = problem.component;
          return (
            <Route
              key={problem.link}
              path={problem.link}
              element={
                <Suspense fallback={<div>Loading...</div>}>
                  <Component />
                </Suspense>
              }
            />
          );
        })}
      </Route>
    </Routes>
  );
}
