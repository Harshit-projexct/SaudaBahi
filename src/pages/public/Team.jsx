import { useState } from "react";
import "./Team.css";

import core1 from "../../assets/core1.png";
import core2 from "../../assets/core2.png";
import core3 from "../../assets/core3.png";

import tech1 from "../../assets/tech1.png";
import tech2 from "../../assets/tech2.png";
import tech3 from "../../assets/tech3.png";
import tech4 from "../../assets/tech4.png";
import tech5 from "../../assets/tech5.png";
import finance1 from "../../assets/finance1.png";
import finance2 from "../../assets/finance2.png";

export default function Team() {
  const [selected, setSelected] = useState(null);

  const Department = ({ title, members }) => (
    <div className="mt-20">
      <h2 className="department-title">{title}</h2>

      <div className="department-grid">
        {members.map((member, index) => (
          <div
            key={index}
            onClick={() => setSelected(member)}
            className="team-card"
          >
            <img src={member.img} alt={member.name} />

            <div className="team-text">
              <h3>{member.name}</h3>
              <p className="role">{member.role}</p>
              <p className="bio">{member.bio}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="bg-slate-50 py-24 px-6">
      <div className="max-w-6xl mx-auto text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-slate-900">
          Meet Our Team
        </h1>
        <p className="mt-4 text-slate-700 max-w-3xl mx-auto text-lg">
          A powerful team driving innovation and ensuring excellence in fintech
          & commodity trading.
        </p>
      </div>

      <div className="max-w-7xl mx-auto">
        <Department
          title="Core Management"
          members={[
            {
              img: core1,
              name: "Sanjay Agarwal",
              role: "CEO & Founder",
              bio: "Strategic leader driving growth & compliance.",
            },
            {
              img: core3,
              name: "Rekha Agarwal",
              role: "Executive Director",
              bio: "15+ years of experience in commodity markets.",
            },
            {
              img: core2,
              name: "Arpit Agarwal",
              role: "Product Engineer",
              bio: "Strategic leader driving growth & compliance.",
            },
          ]}
        />

        <Department
          title="Finance & Support Team"
          members={[
            {
              img: finance1,
              name: "Pratiksha Kumari",
              role: "Chief Finance Officer",
              bio: "Regulatory compliance expert.",
            },
            {
              img: finance2,
              name: "Gaurav Verma",
              role: "Accountant",
              bio: "Manages financial planning.",
            },
            {
              img: tech2,
              name: "Harish Gurjar",
              role: "Office Assistant",
              bio: "Internal audit & reporting.",
            },
          ]}
        />

        <Department
          title="Technology Team"
          members={[
            {
              img: tech4,
              name: "Pradeep Yadav",
              role: "Head - Backend Developer",
              bio: "Architects and maintains the backend infrastructure for secure and efficient trade processing.",
            },
            {
              img: tech1,
              name: "Anant Mann",
              role: "Head - Mobile Apps",
              bio: "Leads mobile app development, ensuring smooth and secure user experience.",
            },
            {
              img: tech3,
              name: "Monika Sharma",
              role: "Application Process QA Analyst",
              bio: "Tests and validates applications, ensuring quality, reliability, and user satisfaction.",
            },
            {
              img: tech5,
              name: "Harshit Kumawat",
              role: "Frontend Developer & Quality Assurance Engineer",
              bio: "Develops responsive UI and performs quality checks to ensure seamless functionality.",
            },
          ]}
        />
      </div>

      {/* MODAL */}
      {selected && (
        <div onClick={() => setSelected(null)} className="modal-backdrop">
          <div onClick={(e) => e.stopPropagation()} className="modal-content">
            <img src={selected.img} alt={selected.name} className="modal-img" />
            <h3 className="text-2xl font-semibold mt-4">{selected.name}</h3>
            <p className="text-indigo-600 mt-1">{selected.role}</p>
            <p className="mt-4 text-slate-600 text-sm">{selected.bio}</p>

            <button onClick={() => setSelected(null)} className="modal-close">
              ✕
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
