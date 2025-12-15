import React from 'react';
import { Code2, Palette, Layers, Figma, Github, Terminal } from 'lucide-react';
import '../styles/Skills.css';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Design',
      icon: <Palette size={32} />,
      skills: ['UI/UX Design', 'Graphic Design', 'Branding']
    },
    {
      title: 'Web',
      icon: <Code2 size={32} />,
      skills: ['HTML', 'CSS', 'JavaScript', 'Responsive Design']
    },
    {
      title: 'Tools',
      icon: <Layers size={32} />,
      skills: ['Figma', 'Canva', 'Git / GitHub', 'VS Code']
    }
  ];

  return (
    <section className="skills-section">
      <div className="skills-container">
        <h2 className="skills-title">Skills & Tools</h2>
        
        <div className="skills-grid">
          {skillCategories.map((category, index) => (
            <div key={index} className="skill-category">
              <div className="skill-icon">{category.icon}</div>
              <h3 className="skill-category-title">{category.title}</h3>
              <div className="skill-tags">
                {category.skills.map((skill, idx) => (
                  <span key={idx} className="skill-tag">{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;