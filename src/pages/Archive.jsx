import ProjectGrid from "../components/ProjectGrid.jsx";
export default function Archive() {
  return (
    <main>
      <ProjectGrid dataUrl="/data/projects.json" collection="archive" />
    </main>
  );
}