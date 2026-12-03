import { caseStudyPath, isModifiedClick, navigate } from './router';

// Opens a case study at /work/<slug> without a page reload. Cmd/Ctrl-click still opens a new tab.
export const openCaseStudy = (event, slug) => {
  if (isModifiedClick(event)) return;
  event.preventDefault();
  navigate(caseStudyPath(slug));
};
