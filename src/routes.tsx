import { createBrowserRouter, type RouteObject } from "react-router";
import { MainLayout } from "./components/layouts/main.layout";
import { Home } from "./pages/home";
import { About } from "./pages/about";
import {
  Facilities,
  Faculty,
  FacultyProfile,
  Principal,
} from "./pages/people.pages";
import {
  Admissions,
  ApplyDocuments,
  ApplyParent,
  ApplyReview,
  ApplyStudent,
  BookVisit,
  FAQ,
  Fees,
} from "./pages/admissions.pages";
import { Academics, CalendarPage, Results } from "./pages/academics.pages";
import { Alumni, CampusLife, Gallery } from "./pages/campus.pages";
import { Article, News } from "./pages/news.pages";
import {
  Careers,
  Contact,
  Downloads,
  ParentPortal,
} from "./pages/support.pages";
import { NotFound, Privacy, Safeguarding, Terms } from "./pages/legal.pages";

const routes: RouteObject[] = [
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "about",
        element: <About />,
      },
      { path: "principal", element: <Principal /> },
      { path: "faculty", element: <Faculty /> },
      { path: "faculty/laila-karim", element: <FacultyProfile /> },
      { path: "facilities", element: <Facilities /> },
      { path: "admissions", element: <Admissions /> },
      { path: "apply", element: <ApplyStudent /> },
      { path: "apply/parent", element: <ApplyParent /> },
      { path: "apply/documents", element: <ApplyDocuments /> },
      { path: "apply/review", element: <ApplyReview /> },
      { path: "fees", element: <Fees /> },
      { path: "book-a-visit", element: <BookVisit /> },
      { path: "faq", element: <FAQ /> },
      { path: "academics", element: <Academics /> },
      { path: "calendar", element: <CalendarPage /> },
      { path: "results", element: <Results /> },
      { path: "campus-life", element: <CampusLife /> },
      { path: "gallery", element: <Gallery /> },
      { path: "alumni", element: <Alumni /> },
      { path: "news", element: <News /> },
      { path: "news/science-fair", element: <Article /> },
      { path: "careers", element: <Careers /> },
      { path: "parent-portal", element: <ParentPortal /> },
      { path: "downloads", element: <Downloads /> },
      { path: "contact", element: <Contact /> },
      { path: "privacy", element: <Privacy /> },
      { path: "terms", element: <Terms /> },
      { path: "safeguarding", element: <Safeguarding /> },
      { path: "*", element: <NotFound /> },
    ],
  },
];

export const router = createBrowserRouter(routes);
