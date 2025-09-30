import React, { useRef } from 'react';
import { useReactToPrint } from 'react-to-print';

const ResumeTemplate = React.forwardRef((props, ref) => (
  <div ref={ref} className="max-w-3xl mx-auto p-8 bg-white text-gray-900 shadow-lg">
    <h1 className="text-4xl font-bold mb-4">Muhammad Tauseef Raza</h1>
    <p className="mb-2 text-indigo-600 font-semibold">Full Stack Web Developer</p>

    <section className="mb-6">
      <h2 className="text-2xl font-semibold border-b border-indigo-600 pb-1 mb-3">Experience</h2>
      <ul className="list-disc list-inside space-y-1">
        <li>Developed responsive web apps with React, Node.js & MongoDB.</li>
        <li>Implemented authentication & CRUD operations using REST APIs.</li>
        <li>Deployed projects on Netlify and Heroku.</li>
      </ul>
    </section>

    <section className="mb-6">
      <h2 className="text-2xl font-semibold border-b border-indigo-600 pb-1 mb-3">Education</h2>
      <p>Masai School - Full Stack Web Development</p>
    </section>

    <section>
      <h2 className="text-2xl font-semibold border-b border-indigo-600 pb-1 mb-3">Skills</h2>
      <p>React, Redux, Node.js, Express, MongoDB, Firebase, Tailwind CSS</p>
    </section>
  </div>
));

const Resume = () => {
  const componentRef = useRef();

  const handlePrint = useReactToPrint({
    content: () => componentRef.current,
    documentTitle: 'Muhammad_Tauseef_Raza_Resume',
  });

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center py-12">
      <ResumeTemplate ref={componentRef} />
      <button
        onClick={handlePrint}
        className="mt-8 px-6 py-3 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition"
      >
        Download Resume (PDF)
      </button>
    </div>
  );
};

export default Resume;
