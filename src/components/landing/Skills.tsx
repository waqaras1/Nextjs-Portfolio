import { skillGroups } from '@/config/Skills';
import React from 'react';

import SectionTitle from '../common/SectionTitle';
import Skill from '../common/Skill';

export default function Skills() {
  return (
    <section className="pb-10">
      <SectionTitle>Skills & Technologies</SectionTitle>
      <div className="flex flex-col gap-6 px-6 pt-6">
        {skillGroups.map((group) => (
          <div key={group.label} className="flex flex-col gap-2">
            <p className="text-secondary pl-1 text-xs font-bold tracking-wide uppercase">
              {group.label}
            </p>
            <div className="flex flex-wrap gap-2">
              {group.skills.map((skill) => (
                <Skill key={skill.name} name={skill.name} href={skill.href}>
                  {skill.icon}
                </Skill>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
