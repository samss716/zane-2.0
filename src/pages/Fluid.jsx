import ProjectGrid from "../components/ProjectGrid.jsx";
export default function Fluid() {
  return (
    <main>
      <ProjectGrid dataUrl="/data/projects.json" collection="fluid" />
    </main>
  );
}