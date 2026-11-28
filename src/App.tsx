/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { CompanyBackgroundSection } from './components/CompanyBackgroundSection';
import { BrandPositioningSection } from './components/BrandPositioningSection';
import { BrandDiscoverySection } from './components/BrandDiscoverySection';
import { DisciplinesSection } from './components/DisciplinesSection';
import { ProjectsSection } from './components/ProjectsSection';
import { LeadershipTeamSection } from './components/LeadershipTeamSection';
import { PracticeMethodSection } from './components/PracticeMethodSection';
import { ConsultationSection } from './components/ConsultationSection';
import { Footer } from './components/Footer';
import { ProjectDossierModal } from './components/ProjectDossierModal';
import type { ProjectCaseStudy } from './data/practiceData';

export default function App() {
  const [activeProject, setActiveProject] = useState<ProjectCaseStudy | null>(null);
  const [selectedTypology, setSelectedTypology] = useState<string>(
    'Commercial & Mixed-Use',
  );

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSelectTypologyAndConsult = (typology: string) => {
    setSelectedTypology(typology);
    setActiveProject(null);
    scrollToSection('consultation');
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#1A1A1A]">
      <Navbar />

      <main className="flex-1">
        <Hero
          onConsultClick={() => scrollToSection('consultation')}
          onProjectsClick={() => scrollToSection('projects')}
        />
        <CompanyBackgroundSection />
        <BrandPositioningSection />
        <BrandDiscoverySection />
        <DisciplinesSection />
        <ProjectsSection onInspectProject={setActiveProject} />
        <LeadershipTeamSection onConsultDirector={handleSelectTypologyAndConsult} />
        <PracticeMethodSection />
        <ConsultationSection selectedTypology={selectedTypology} />
      </main>

      <Footer />

      <ProjectDossierModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
        onDiscussSimilar={handleSelectTypologyAndConsult}
      />
    </div>
  );
}
