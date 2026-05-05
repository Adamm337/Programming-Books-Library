import React from 'react';
import './About.css';

const TEAM = [
  { id: 1, name: 'Adam Hamdan',   studentId: '2432126' },
  { id: 2, name: 'Ayman Alzaben', studentId: '2434044'       },
  { id: 3, name: 'Mohammed',      studentId: '2439305'       },
];

function About() {
  return (
    <div className="about-wrapper">
      <div className="about-card">

       
        <section className="about-section">
          <h1 className="about-title">Project Overview</h1>
          <p className="about-text">
            This project is a university assignment focused on building
            a modern front-end web application using React. The application
            demonstrates a multi-page, responsive user interface with
            client-side routing, reusable components, and interactive
            features such as searching and sorting data.
          </p>
          <p className="about-text">
            Built as part of the course material, this project applies
            core concepts including ES6+ JavaScript, React functional
            components, hooks, and responsive design principles.
          </p>
        </section>

       
        <div className="about-divider"></div>

        <section className="about-section">
          <h2 className="about-title">Team Information</h2>
          <ul className="about-team">
            {TEAM.map((member) => (
              <li key={member.id} className="about-member">
                <span className="member-name">{member.name}</span>
                <span className="member-id">{member.studentId}</span>
              </li>
            ))}
          </ul>
        </section>

      </div>
    </div>
  );
}

export default About;