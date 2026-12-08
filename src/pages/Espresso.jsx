import ProjectGrid from "../components/ProjectGrid.jsx";
export default function Espresso() {
  return (
    <main>
      <ProjectGrid dataUrl="/data/projects.json" collection="espresso" />
    </main>
  );
}