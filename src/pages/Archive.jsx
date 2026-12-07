import ProjectGrid from "../components/ProjectGrid.jsx";
export default function ArchivePage() {
  return (
    <main>
      <ProjectGrid dataUrl="/data/projects.json" collection="archive" />
    </main>
  );
}