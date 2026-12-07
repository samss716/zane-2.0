import ProjectGrid from "../components/ProjectGrid.jsx";
export default function SimulationsPage() {
  return (
    <main>
      <ProjectGrid dataUrl="/data/projects.json" collection="sim" />
    </main>
  );
}