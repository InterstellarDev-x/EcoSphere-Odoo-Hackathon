const faqs = [
  {
    question: "How does EcoSphere handle global compliance?",
    answer:
      "EcoSphere supports major ESG frameworks like GRI, TCFD, SASB and automatically maps your sustainability data to reporting standards.",
  },
  {
    question: "Can EcoSphere integrate with our ERP?",
    answer:
      "Yes. EcoSphere integrates with SAP, Oracle, Salesforce and many other enterprise platforms through secure APIs.",
  },
  {
    question: "Is our company data secure?",
    answer:
      "Absolutely. Enterprise-grade encryption, role-based access control and audit logs ensure your ESG data remains secure.",
  },
];

export default function FAQ() {
  return (
    <section className="bg-[#09090B] py-24 px-6">
      <div className="max-w-4xl mx-auto">

        <h2 className="text-4xl font-bold text-white text-center mb-16">
          Frequently Asked Questions
        </h2>

        <div className="space-y-6">

          {faqs.map((faq) => (
            <div
              key={faq.question}
              className="bg-[#18181B] border border-zinc-800 rounded-2xl p-6"
            >
              <h3 className="text-xl font-semibold text-white mb-3">
                {faq.question}
              </h3>

              <p className="text-gray-400 leading-7">
                {faq.answer}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}