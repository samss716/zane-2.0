import ProjectGrid from "../components/ProjectGrid.jsx";
export default function FluidPage() {
  return (
    <main>
      <ProjectGrid dataUrl="/data/projects.json" collection="fluid" />
    </main>
  );
}