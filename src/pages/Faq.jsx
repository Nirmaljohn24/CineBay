import React from "react";

function Faq() {
  const faqs = [
    {
      question: "What is a Cinematic Junior Artist course?",
      answer:
        "This course is designed to introduce aspiring artists to the basics of working in films, covering acting techniques, on-set behavior, and professional skills.",
    },
    {
      question: "Do I need prior experience to join?",
      answer:
        "No prior experience is required. The course is suitable for beginners who want to explore opportunities in the film industry.",
    },
    {
      question: "How long does the course take?",
      answer:
        "The duration typically ranges from 3 to 6 months depending on the program level and learning pace.",
    },
    {
      question: "Will I get practical training?",
      answer:
        "Yes, the course includes practical workshops, mock auditions, and on-set simulation exercises to prepare you for real opportunities.",
    },
    {
      question: "Is there any age limit for joining?",
      answer:
        "Most institutes accept students between 18–35 years, though some offer flexible options depending on talent and interest.",
    },
    {
      question: "Will the course help me find opportunities?",
      answer:
        "The program connects students with casting calls, industry networks, and provides guidance to attend auditions.",
    },
    {
      question: "What skills will I gain from this course?",
      answer:
        "You will learn acting basics, expressions, timing, dialogue delivery, discipline on set, and how to adapt to different roles.",
    },
    {
      question: "Do I get a certificate after completion?",
      answer:
        "Yes, most courses provide a certificate of completion which helps in showcasing your training while applying for roles.",
    },
  ];

  return (
    <div className="w-full py-10 bg-white">
      <div className="max-w-3xl mx-auto p-6">
        <h2 className="text-3xl font-bold mb-6 text-gray-800 text-center bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 bg-clip-text text-transparent">
          Frequently Asked Questions
        </h2>
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="collapse collapse-arrow border border-orange-200 bg-white rounded-lg shadow"
            >
              <input type="checkbox" />
              <div className="collapse-title text-lg font-medium text-gray-900">
                {faq.question}
              </div>
              <div className="collapse-content text-gray-700">
                <p>{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Faq;
