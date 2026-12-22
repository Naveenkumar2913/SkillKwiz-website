"use client";

import { useState } from "react";
import { Search, MapPin } from "lucide-react";

export default function EmployerCandidateList() {
  const [selectedGender, setSelectedGender] = useState<
    "male" | "female" | "both"
  >("male");

  const [selectedSkills, setSelectedSkills] = useState<string[]>(["C#"]);
  const [searchTerm, setSearchTerm] = useState("");
  const [location, setLocation] = useState("");
  const [jobFamily, setJobFamily] = useState("");

  const toggleSkill = (skill: string) => {
    setSelectedSkills((prev) =>
      prev.includes(skill)
        ? prev.filter((s) => s !== skill)
        : [...prev, skill]
    );
  };

  const candidates = [
    {
      id: 1,
      name: "K. Pradeep Kishor",
      initial: "P",
      company: "SkillKwizz",
      skills: ["C#", "Java", "SQL"],
      percentile: 85,
      location: "Bangalore",
      color: "bg-green-600",
    },
    {
      id: 2,
      name: "Manoj",
      initial: "M",
      company: "SkillKwizz",
      skills: ["C#", "Java", "SQL"],
      percentile: 85,
      location: "Bangalore",
      color: "bg-yellow-600",
    },
    {
      id: 3,
      name: "Kasiro",
      initial: "M",
      company: "SkillKwizz",
      skills: ["C#", "Java", "SQL"],
      percentile: 85,
      location: "Bangalore",
      color: "bg-teal-600",
    },
    {
      id: 4,
      name: "Ravi",
      initial: "R",
      company: "SkillKwizz",
      skills: ["C#", "Java", "SQL"],
      percentile: 85,
      location: "Bangalore",
      color: "bg-blue-800",
    },
  ];

  const filteredCandidates = candidates.filter((candidate) => {
    const matchesSearch =
      candidate.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      candidate.skills.some((skill) =>
        skill.toLowerCase().includes(searchTerm.toLowerCase())
      );

    const matchesLocation = candidate.location
      .toLowerCase()
      .includes(location.toLowerCase());

    const matchesSkills =
      selectedSkills.length === 0 ||
      selectedSkills.some((skill) => candidate.skills.includes(skill));

    return matchesSearch && matchesLocation && matchesSkills;
  });

  const clearFilters = () => {
    setSearchTerm("");
    setLocation("");
    setJobFamily("");
    setSelectedSkills([]);
    setSelectedGender("both");
  };

  return (
    <div className="text-white">
      {/* Search Bar */}
      <div className="bg-[#1a2b4a] rounded-2xl overflow-hidden mb-6">
        <div className="grid grid-cols-1 md:grid-cols-4">
          <div className="flex items-center px-4 py-3 border-b md:border-b-0 md:border-r border-gray-600">
            <Search className="w-5 h-5 mr-2 text-gray-400 shrink-0" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Candidate Name / Skill"
              className="bg-transparent w-full focus:outline-none text-white placeholder-gray-400"
            />
          </div>

          <div className="flex items-center px-4 py-3 border-b md:border-b-0 md:border-r border-gray-600">
            <MapPin className="w-5 h-5 mr-2 text-gray-400 shrink-0" />
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="Location"
              className="bg-transparent w-full focus:outline-none text-white placeholder-gray-400"
            />
          </div>

          <div className="flex items-center px-4 py-3 border-b md:border-b-0 md:border-r border-gray-600">
            <select
              value={jobFamily}
              onChange={(e) => setJobFamily(e.target.value)}
              className="w-full bg-[#1a2b4a] focus:outline-none text-white"
            >
              <option value="">Job Family</option>
              <option value="software">Software Development</option>
              <option value="data">Data Science</option>
              <option value="design">Design</option>
            </select>
          </div>

          <div className="flex items-center justify-between px-4 py-3">
            <button
              onClick={clearFilters}
              className="text-white hover:text-gray-300"
            >
              Clear
            </button>

            <button className="bg-[#00bcd4] text-white px-6 py-2 rounded-full hover:bg-[#00a5bb]">
              Search
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* Filter Section */}
        <div className="md:col-span-1">
          <div className="bg-[#4a63b3] rounded-lg overflow-hidden">
            <div className="p-4 text-xl font-medium">Filter</div>

            <div className="border-t border-blue-400 p-4">
              <h3 className="text-lg mb-3">Gender</h3>

              <div className="space-y-2">
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={
                      selectedGender === "male" ||
                      selectedGender === "both"
                    }
                    onChange={() =>
                      setSelectedGender(
                        selectedGender === "female" ? "both" : "male"
                      )
                    }
                    className="w-4 h-4 mr-2"
                  />
                  Male
                </label>

                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={
                      selectedGender === "female" ||
                      selectedGender === "both"
                    }
                    onChange={() =>
                      setSelectedGender(
                        selectedGender === "male" ? "both" : "female"
                      )
                    }
                    className="w-4 h-4 mr-2"
                  />
                  Female
                </label>
              </div>
            </div>

            <div className="border-t border-blue-400 p-4">
              <h3 className="text-lg mb-3">Skills</h3>

              {["C#", "Java", "SQL", "Python"].map((skill) => (
                <label key={skill} className="flex items-center mb-2">
                  <input
                    type="checkbox"
                    checked={selectedSkills.includes(skill)}
                    onChange={() => toggleSkill(skill)}
                    className="w-4 h-4 mr-2"
                  />
                  {skill}
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Candidate List */}
        <div className="md:col-span-3 space-y-4">
          {filteredCandidates.length > 0 ? (
            filteredCandidates.map((candidate) => (
              <div
                key={candidate.id}
                className="bg-[#4a63b3]/80 rounded-lg p-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div className="flex items-center">
                    <div
                      className={`w-12 h-12 rounded-full ${candidate.color} flex items-center justify-center text-white text-2xl font-bold mr-4 shrink-0`}
                    >
                      {candidate.initial}
                    </div>

                    <div>
                      <h3 className="text-xl font-medium">
                        {candidate.name}
                      </h3>

                      <p className="text-gray-300">{candidate.company}</p>

                      <div className="flex flex-wrap items-center gap-2 mt-2 text-sm">
                        <p>Skills: {candidate.skills.join(", ")}</p>

                        <span className="hidden sm:inline text-gray-400">|</span>

                        <p>Percentile Score: {candidate.percentile}</p>

                        <span className="hidden sm:inline text-gray-400">|</span>

                        <div className="flex items-center">
                          <MapPin className="w-4 h-4 mr-1" />
                          {candidate.location}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Download Demo Report */}
                  <a
                    href="/reports/candidate-skill-report-demo.pdf"
                    download={`SkillKwiz-${candidate.name
                      .replace(/\s+/g, "-")}-Assessment-Report.pdf`}
                    className="inline-flex justify-center items-center bg-[#00bcd4] text-white px-5 py-2 rounded-lg hover:bg-[#00a5bb] transition whitespace-nowrap"
                  >
                    View Report
                  </a>
                </div>
              </div>
            ))
          ) : (
            <div className="bg-[#4a63b3]/80 rounded-lg p-8 text-center">
              No candidates found.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}