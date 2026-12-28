/** Shared by the contact form and the route that sends its messages. */
export const topics = [
  "Web Design & Development",
  "Digital Systems",
  "Smart IoT Systems",
  "E-Mboni",
  "SEO & Online Visibility",
  "Branding & Identity",
  "Internships & Training",
  "Other",
];

export const limits = { name: 100, email: 200, message: 5000 };

export type Enquiry = { name: string; email: string; topic: string; message: string };

export const enquirySubject = (e: Enquiry) => `${e.topic} enquiry from ${e.name}`;
export const enquiryBody = (e: Enquiry) => `${e.message}\n\n${e.name}\n${e.email}`;
