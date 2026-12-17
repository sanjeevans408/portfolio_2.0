import records from "../../server/certificates.json";

export const certificateFolder =
  "https://drive.google.com/drive/folders/1tJ6D20O0xpP192kpPuv-VXke9oYWPlT1?usp=drive_link";
export const certificates = records.map((record) => {
  const file = "https://drive.google.com/file/d/" + record.driveId;
  return { ...record, credential: file + "/view", preview: file + "/preview" };
});
export type Certificate = (typeof certificates)[number];
export const categories = [...new Set(certificates.map((item) => item.category))];

export function certificateInfo(item: Certificate) {
  return [item.organization, item.date].filter(Boolean).join(" · ");
}

export function searchCertificates(query: string, category = "") {
  const words = query
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter(Boolean);
  return certificates.filter((item) => {
    if (category && category !== item.category) return false;
    const text = [item.title, item.organization, item.date, item.category].join(" ").toLowerCase();
    return words.every((word) => text.includes(word));
  });
}

// Existing portfolio entries without a matching document in the supplied folder.
export const additionalTraining = [
  { title: "Python 101 for Data Science", organization: "Kaggle", date: "2024" },
  { title: "HackerRank Certification", organization: "HackerRank", date: "2024" },
  { title: "Full Stack MERN Workshop", organization: "AnaptyCodeEmy / ECLearnix", date: "2024" },
  { title: "Machine Learning", organization: "Coursera", date: "2024" },
  { title: "SQL Workshop", organization: "SQL Academy", date: "2023" },
  { title: "Web Development", organization: "Udemy", date: "2023" },
  { title: "N8N Automation", organization: "N8N Community", date: "2024" },
];
