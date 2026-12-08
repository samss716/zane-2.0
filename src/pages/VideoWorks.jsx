import ProjectGrid from "../components/ProjectGrid.jsx";
export default function VideoWorks() {
  return (
    <main>
      <ProjectGrid dataUrl="/data/projects.json" collection="video" />
    </main>
  );
}