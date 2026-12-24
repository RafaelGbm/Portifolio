import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Featured from "@/components/Featured";
import Experience from "@/components/Experience";
import Certifications from "@/components/Certifications";
import GithubStats, { loadGithub } from "@/components/GithubStats";
import Cta from "@/components/Cta";
import Scene from "@/components/Scene";
import { getCertifications, getExperiences, getProfile, getProjects, getSkills } from "@/lib/content";

export const revalidate = 300;

/**
 * A home é uma sequência de cenas fixas na tela: o scroll avança o que acontece dentro de cada uma
 * (ver .scene no globals.css), em vez de empurrar a página para cima.
 */
export default async function Home() {
  const [profile, projects, skills, certs, experiences, github] = await Promise.all([
    getProfile(),
    getProjects(),
    getSkills(),
    getCertifications(),
    getExperiences(),
    loadGithub(),
  ]);
  const featured = projects.filter((p) => p.featured).slice(0, 4);

  return (
    <>
      <Scene first h="240vh" label="Início">
        <Hero profile={profile} />
      </Scene>
      <Scene h="340vh" label="Sobre">
        <About profile={profile} />
      </Scene>
      <Scene h="220vh" label="Tecnologias">
        <Skills skills={skills} />
      </Scene>
      <Scene h={`${(featured.length + 1) * 60 + 100}vh`} label="Projetos em destaque">
        <Featured projects={featured} total={projects.length} />
      </Scene>
      <Scene h="300vh" label="Trajetória">
        <Experience items={experiences} />
      </Scene>
      <Scene h="280vh" label="Certificações">
        <Certifications items={certs} />
      </Scene>
      {github && (
        <Scene h="230vh" label="GitHub">
          <GithubStats data={github} />
        </Scene>
      )}
      <Scene last h="170vh" label="Contato">
        <Cta email={profile.email} />
      </Scene>
    </>
  );
}
