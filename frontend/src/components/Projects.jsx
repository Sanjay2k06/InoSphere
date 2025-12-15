import React from 'react';
import { ExternalLink } from 'lucide-react';
import '../styles/Projects.css';
import { mockProjects } from '../data/mockData';

const Projects = () => {
  return (
    <section id="projects" className="projects-section">
      <div className="projects-container">
        <h2 className="projects-title">Featured Work</h2>
        <p className="projects-subtitle">A selection of recent projects and designs</p>
        
        <div className="projects-grid">
          {mockProjects.map((project, index) => (
            <div key={index} className="project-card">
              <div className="project-image">
                <div className="project-image-placeholder">
                  <span className="project-category-badge">{project.category}</span>
                </div>
              </div>
              
              <div className="project-content">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
                
                <button className="project-btn">
                  {project.category === 'Visiting Card' ? 'View Design' : 'Know More'}
                  <ExternalLink size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;