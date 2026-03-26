import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>B.Tech in Information Technology</h4>
                <h5>Aditya Silver Oak Institute of Technology, Ahmedabad</h5>
              </div>
              <h3>2022-2026</h3>
            </div>
            <p>
              Pursuing Bachelor of Technology with a CGPA of 7.53. Relevant coursework: Python Basics, Data Structures, DBMS, Computer Networks.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Bench Sales Recruiter</h4>
                <h5>Radiance Tech Consulting LLP, Ahmedabad</h5>
              </div>
              <h3>Feb-Apr 2025</h3>
            </div>
            <p>
              Assisted in candidate sourcing, screening, and coordination. Prepared job descriptions and maintained recruitment documentation. Strengthened communication and professional coordination skills.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
