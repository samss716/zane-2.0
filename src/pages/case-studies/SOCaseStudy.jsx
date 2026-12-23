import CaseStudyHero from "../../components/CaseStudyHero.jsx";
import BackButton from "../../components/BackButton.jsx";

export default function SOCaseStudy() {
  return (
    <main className="min-h-screen pt-20">
      <CaseStudyHero
        eyebrow="Case Study"
        title="Solution Owners Hub"
        subtitle="Application for Solution Owners to navigate enterprise tools, functionalities, and people"
        image="/media/web/SO/SO-low-fidelity.png"
      />
      <div className="mx-auto w-full max-w-7xl px-6 pt-8 sm:px-8 lg:px-12">
        <BackButton to="/web-design" label="Back to Web Design" />
      </div>
    </main>
  );
}