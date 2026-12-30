import { SITE } from '../data/content';
import Tabs from './Tabs';
import { AcademicList, AchievementCards, CertGroups, JobAccordion, JobList, ProjectList, SkillGroups } from './parts';

export function ExperienceSection() {
  const exp = SITE.experience;
  return (
    <Tabs
      initial={1}
      tabs={[
        { label: 'Navigating Careers', content: <JobAccordion jobs={exp.internships} /> },
        { label: 'Corporate Insights', content: <JobAccordion jobs={exp.professional} /> },
        { label: 'Beyond Campus', content: <JobAccordion jobs={exp.clubs} /> },
        { label: 'Success Highlights', content: <AchievementCards items={exp.achievements} /> },
      ]}
    />
  );
}

export function EducationSection() {
  const certs = SITE.education.certifications;
  return (
    <Tabs
      tabs={[
        { label: 'Academic', content: <AcademicList items={SITE.education.academic} /> },
        {
          label: 'Certifications',
          content: (
            <div className="sub-tabs">
              <Tabs
                tabs={[
                  { label: 'Tech', content: <CertGroups groups={certs.tech} /> },
                  { label: 'Non-Tech', content: <CertGroups groups={certs.nonTech} /> },
                ]}
              />
            </div>
          ),
        },
      ]}
    />
  );
}

export function ProjectsSection() {
  return (
    <Tabs
      initial={2}
      tabs={[
        { label: 'Creativity', content: <ProjectList items={SITE.projects} /> },
        { label: 'Exploration', content: <ProjectList items={SITE.research} /> },
        { label: 'Expertise', content: <SkillGroups groups={SITE.skills} /> },
      ]}
    />
  );
}
