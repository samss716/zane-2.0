import CaseStudyHero from "../../components/CaseStudyHero.jsx";
import CaseStudySectionNav from "../../components/CaseStudySectionNav.jsx";
import CaseStudyOverview from "../../components/CaseStudyOverview.jsx";
import Counter from "../../components/Counter.jsx";

export default function SOCaseStudy() {
  return (
    <main className="min-h-screen pt-20">
  <CaseStudyHero
    eyebrow="Case Study"
    title="Solution Owners Hub"
    subtitle="Application for Solution Owners to navigate enterprise tools, functionalities, and people"
    video="/media/web/letters/letters-vid.mp4"
  />
    </main>
  );
}