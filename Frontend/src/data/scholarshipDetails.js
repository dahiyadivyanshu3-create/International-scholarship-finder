// Key = scholarship ka id (scholarships.js wala). Backend aane par ye database se aayega.
const details = {
  1: {
    about:
      "Funding for international students to pursue graduate study, research or teaching in the United States.",
    eligibility: [
      "Bachelor's degree with a strong academic record",
      "Good English language proficiency",
      "Apply through the programme office in your home country",
    ],
    benefits: ["Tuition coverage", "Monthly living allowance", "Health insurance", "Travel grant"],
    howToApply: [
      "Check eligibility on the official website",
      "Prepare your documents and statement of purpose",
      "Submit the online application before the deadline",
    ],
    faqs: [{ q: "Is this scholarship fully funded?", a: "Funding depends on the programme. Check the official website." }],
  },
  2: {
    about: "A UK government scholarship for international students to study a one-year master's degree in the UK.",
    eligibility: [
      "Undergraduate degree",
      "Work experience as required by the programme",
      "Intention to return to your home country after the course",
    ],
    benefits: ["Tuition fees", "Monthly stipend", "Travel costs"],
    howToApply: ["Choose your courses", "Complete the online application", "Submit references and documents"],
    faqs: [{ q: "Can I apply for any course?", a: "Only for courses listed by the scholarship. Check the official site." }],
  },
  3: {
    about: "Scholarships from the German Academic Exchange Service for study and research in Germany.",
    eligibility: ["Bachelor's degree", "Good academic record", "Motivation letter and recommendation letters"],
    benefits: ["Monthly payment", "Health insurance", "Travel allowance"],
    howToApply: ["Find your programme in the DAAD database", "Prepare the required documents", "Apply online"],
    faqs: [{ q: "Do I need to know German?", a: "It depends on the programme. Many courses are in English." }],
  },
  4: {
    about: "A scholarship for students from developing countries to study in Australia.",
    eligibility: ["Citizen of an eligible country", "Meets the academic requirements", "Plans to contribute to your home country"],
    benefits: ["Tuition fees", "Travel", "Living allowance", "Health cover"],
    howToApply: ["Check if your country is eligible", "Complete the online application", "Submit documents before the deadline"],
    faqs: [{ q: "Who can apply?", a: "Students from eligible developing countries. Check the official list." }],
  },
  5: {
    about: "Joint master's programmes offered by universities across Europe.",
    eligibility: ["Bachelor's degree", "English proficiency", "Meets the programme's own requirements"],
    benefits: ["Funding varies by programme", "Study at more than one European university"],
    howToApply: ["Select a master's programme", "Apply directly to that programme", "Check its scholarship rules"],
    faqs: [{ q: "Do I apply once for all programmes?", a: "No. Each programme has its own application." }],
  },
};

export default details;