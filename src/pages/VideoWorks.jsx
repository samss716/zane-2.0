import ProjectGrid from "../components/ProjectGrid.jsx";
export default function VideoWorksPage() {
  return (
    <main>
      <ProjectGrid dataUrl="/data/projects.json" collection="video" />
    </main>
  );
}