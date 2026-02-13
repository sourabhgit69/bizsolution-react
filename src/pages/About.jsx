import { useEffect, useState } from "react";

function About() {

  const [projects, setProjects] = useState(0);
  const [clients, setClients] = useState(0);
  const [years, setYears] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProjects(prev => (prev < 120 ? prev + 2 : 120));
      setClients(prev => (prev < 80 ? prev + 1 : 80));
      setYears(prev => (prev < 5 ? prev + 1 : 5));
    }, 40);

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <section className="section about-hero">
        <h2>About BizSolution</h2>
        <p>
          Delivering scalable and innovative digital solutions.
        </p>
      </section>

      <section className="section">
        <div className="grid">
          <div className="card counter">
            <h3>{projects}+</h3>
            <p>Projects Completed</p>
          </div>

          <div className="card counter">
            <h3>{clients}+</h3>
            <p>Happy Clients</p>
          </div>

          <div className="card counter">
            <h3>{years}+</h3>
            <p>Years Experience</p>
          </div>
        </div>
      </section>
    </>
  );
}

export default About;
