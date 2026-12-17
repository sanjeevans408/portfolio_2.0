import records from "../../server/experience.json";
import { certificates } from "./certificates";

export const experiences = records.map((role) => ({
  ...role,
  certificate: certificates.find((item) => item.driveId === role.certificateId),
}));

export const education = [
  {
    year: "2020–2021",
    level: "10th Grade",
    school: "Government Boys Higher Secondary School, Bargur",
    stream: "Computer Science",
  },
  {
    year: "2022–2023",
    level: "12th Grade",
    school: "Government Boys Higher Secondary School, Bargur",
    stream: "Computer Science",
  },
  {
    year: "Aug 2023 – Aug 2027",
    level: "B.E Computer Science",
    school: "PSV College of Engineering & Technology (Anna University)",
    cgpa: "7.77",
    coursework: [
      "Data Structures",
      "Machine Learning",
      "DBMS",
      "Web Technologies",
      "Software Engineering",
    ],
  },
];
