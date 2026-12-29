import { getFeaturedProjects } from "@/data/projects";
import { getAllArticles } from "@/lib/writing";
import { CinematicPortfolioStage } from "@/components/CinematicPortfolioStage";

export default function HomePage() {
  const featuredProjects = getFeaturedProjects();
  const recentArticles = getAllArticles().slice(0, 3);

  return (
    <CinematicPortfolioStage
      featuredProjects={featuredProjects}
      recentArticles={recentArticles}
    />
  );
}
