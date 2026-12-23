import CaseStudyHero from "../../components/CaseStudyHero.jsx";
import CaseStudySectionNav from "../../components/CaseStudySectionNav.jsx";
import CaseStudyOverview from "../../components/CaseStudyOverview.jsx";
import Counter from "../../components/Counter.jsx";

export default function BookClubCaseStudy() {
  return (
    <main className="min-h-screen pt-20">
  <CaseStudyHero
    eyebrow="Case Study"
    title="RoundTbl"
    subtitle="Designing a more social and intuitive reading experience created for book lovers and discussion enthusiasts."
    video="/media/web/rndtbl/book-club.mp4"
  />
    </main>
  );
}