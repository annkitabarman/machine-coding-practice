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
    title: "Modal Dialog",
    link: "/modal-dialog",
    component: lazy(() => import("../src/pages/problems/ModalDialog")),
  },
];
