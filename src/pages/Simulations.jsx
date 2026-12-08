import ProjectGrid from "../components/ProjectGrid.jsx";
export default function Simulations() {
  return (
    <main>
      <ProjectGrid dataUrl="/data/projects.json" collection="sim" />
    </main>
  );
}