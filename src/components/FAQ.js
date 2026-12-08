
import React, { useState } from "react";
import "./FAQ.css";

const faqData = [
  {
    question: "Where is King 11 Resort located?",
    answer:
      "King 11 Resort offers a peaceful and welcoming setting for guests looking to relax and enjoy a comfortable stay. Contact our team for the exact location and directions.",
  },
  {
    question: "What types of rooms are available?",
    answer:
      "King 11 Resort offers thoughtfully designed accommodation, including spacious suites and comfortable villas. Room options and availability can be confirmed with our reservations team.",
  },
  {
    question: "How can I book a room?",
    answer:
      "You can contact our team directly to enquire about room availability, pricing and reservations. Our team will help you choose a suitable accommodation option.",
  },
  {
    question: "Is King 11 Resort suitable for families and groups?",
    answer:
      "Yes. King 11 Resort provides a welcoming environment for families, friends and groups, with comfortable accommodation and spaces to relax and spend quality time together.",
  },
  {
    question: "Can I organise weddings and corporate events?",
    answer:
      "You can contact King 11 Resort to discuss weddings, celebrations, corporate gatherings and private events. Our team can help you explore the available spaces and arrangements.",
  },
  {
    question: "Does the resort offer dining facilities?",
    answer:
      "Guests can enjoy dining at the resort. Please contact our team for information about the current menu, dining timings and availability.",
  },
];

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const handleToggle = (index) => {
    setActiveIndex((previousIndex) =>
      previousIndex === index ? null : index
    );
  };

  return (
    <section className="faq-section">
      <div className="faq-wrapper">

        <div className="faq-header">
          <span className="faq-eyebrow">
            <span className="faq-eyebrow-line"></span>
            GOOD TO KNOW
          </span>

          <h2 className="faq-heading section-heading">
            Frequently Asked
            <br />
            <em>Questions</em>
          </h2>

          <p className="faq-subheading section-subheading">
            Everything you need to know about your stay,
            accommodation, dining and celebrations at King 11 Resort.
          </p>
        </div>

        <div className="faq-grid">
          {faqData.map((faq, index) => {
            const isOpen = activeIndex === index;
            const answerId = `faq-answer-${index}`;

            return (
              <article
                className={`faq-item ${
                  isOpen ? "faq-item-active" : ""
                }`}
                key={faq.question}
              >
                <button
                  type="button"
                  className="faq-question page-text"
                  onClick={() => handleToggle(index)}
                  aria-expanded={isOpen}
                  aria-controls={answerId}
                >
                  <span className="faq-question-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <span className="faq-question-text">
                    {faq.question}
                  </span>

                  <span
                    className={`faq-icon ${
                      isOpen ? "faq-icon-open" : ""
                    }`}
                    aria-hidden="true"
                  >
                    <span className="faq-icon-horizontal"></span>
                    <span className="faq-icon-vertical"></span>
                  </span>
                </button>

                <div
                  id={answerId}
                  className={`faq-answer-wrapper ${
                    isOpen ? "faq-answer-open" : ""
                  }`}
                  aria-hidden={!isOpen}
                  inert={!isOpen}
                >
                  <div className="faq-answer">
                    <p className="page-text">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="faq-contact">
          <p className="faq-contact-text page-text">
            Still have questions about your stay?
          </p>

          <a href="/contact" className="faq-contact-link">
            Get in Touch
            <span aria-hidden="true">↗</span>
          </a>
        </div>

      </div>
    </section>
  );
};

export default FAQ;
