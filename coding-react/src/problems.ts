import { lazy } from "react";

export const easy_problems = [
  {
    title: "Accordion",
    link: "/accordion",
    component: lazy(() => import("../src/pages/problems/Accordion")),
  },
  {
    title: "Accessible Tabs",
    link: "/accessible-tabs",
    component: lazy(() => import("../src/pages/problems/AccessibleTabs")),
  },
  {
    title: "Star Rating",
    link: "/star-rating",
    component: lazy(() => import("../src/pages/problems/StarRating")),
  },
  {
    title: "Progress Bar",
    link: "/progress-bar",
    component: lazy(() => import("../src/pages/problems/ProgressBar")),
  },
];
