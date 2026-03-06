import "./StudentProfile.css";

export default function StudentProfile() {
  return (
    <div className="profile-bg">
      <div className="profile-box">
        <div className="profile-header">
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQVeCTHwhF7MEsJ0LWuftl31JDLXFqcqE9Vmw&s"
            alt="Profile"
            className="profile-img"
          />
          <h2>SURYA</h2>
          <p className="subtitle">CSE Student | Web Developer</p>
        </div>

        <div className="profile-info">
          <div>
            <span>Roll No</span>
            <p>2500032585</p>
          </div>
          <div>
            <span>Graduation</span>
            <p>2025</p>
          </div>
          <div>
            <span>Email</span>
            <p>surya@student.edu</p>
          </div>
          <div>
            <span>Skills</span>
            <p>React, Python, UI/UX</p>
          </div>
        </div>

        <button className="profile-btn">View Portfolio</button>
      </div>
    </div>
  );
}
