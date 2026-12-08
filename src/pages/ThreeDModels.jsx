import ProjectGrid from "../components/ProjectGrid.jsx";
export default function ThreeDModels() {
  return (
    <main>
      <ProjectGrid dataUrl="/data/projects.json" collection="3d" />
    </main>
  );
}