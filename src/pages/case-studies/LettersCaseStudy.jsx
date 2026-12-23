import CaseStudyHero from "../../components/CaseStudyHero.jsx";
import CaseStudySectionNav from "../../components/CaseStudySectionNav.jsx";
import CaseStudyOverview from "../../components/CaseStudyOverview.jsx";
import Counter from "../../components/Counter.jsx";

export default function LettersCaseStudy() {
  return (
    <main className="min-h-screen pt-20">
  <CaseStudyHero
    eyebrow="Case Study"
    title="Letters Band"
    subtitle="Web experience and Admin dashboard for Letters Band, DTX"
    video="/media/web/letters/letters-vid.mp4"
  />
    </main>
  );
}