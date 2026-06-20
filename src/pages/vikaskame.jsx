
import React from "react";

const Vikaskame = () => {
  const projects = [
    {
      title: "रस्ते विकास",
      image: "/images/road.jpg",
      description:
        "परिसरातील मुख्य व अंतर्गत रस्त्यांचे रुंदीकरण, डांबरीकरण आणि आधुनिकीकरण.",
    },
    {
      title: "पाणीपुरवठा",
      image: "/images/water.jpg",
      description:
        "नागरिकांना स्वच्छ व नियमित पाणीपुरवठा उपलब्ध करून देण्यासाठी विविध योजना.",
    },
    {
      title: "स्वच्छता अभियान",
      image: "/images/clean.jpg",
      description:
        "स्वच्छ परिसर, कचरा व्यवस्थापन आणि आरोग्यदायी वातावरण निर्मिती.",
    },
    {
      title: "उद्याने व सार्वजनिक ठिकाणे",
      image: "/images/garden.jpg",
      description:
        "मुलांसाठी, ज्येष्ठांसाठी आणि नागरिकांसाठी आधुनिक उद्याने विकसित केली.",
    },
    {
      title: "स्मार्ट सिटी उपक्रम",
      image: "/images/smartcity.jpg",
      description:
        "डिजिटल सुविधा, स्मार्ट लाईटिंग आणि आधुनिक नागरी सुविधा उपलब्ध.",
    },
    {
      title: "नागरिक सुविधा",
      image: "/images/public.jpg",
      description:
        "सामुदायिक सभागृह, बसथांबे, पादचारी मार्ग आणि सार्वजनिक सुविधा विकास.",
    },
  ];

  const ongoingProjects = [
    "नवीन रस्ते विकास प्रकल्प",
    "जलवाहिनी सुधारणा योजना",
    "स्मार्ट स्ट्रीट लाईट प्रकल्प",
    "हरित उद्यान विकास योजना",
  ];

  return (
    <div className="bg-gray-50">

      {/* Hero Section */}
      <section className="relative h-[70vh] flex items-center justify-center">
        <img
          src="/images/development-banner.jpg"
          alt=""
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-black/60"></div>

        <div className="relative z-10 text-center text-white px-6">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            विकासकामे
          </h1>

          <p className="text-xl md:text-2xl max-w-4xl mx-auto">
            नागरिकांच्या जीवनमानात सुधारणा करण्यासाठी
            सातत्याने राबविण्यात आलेली विकासकामे.
          </p>
        </div>
      </section>

      {/* Statistics */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">

          <div className="grid md:grid-cols-4 gap-6">

            <div className="bg-orange-500 text-white rounded-3xl p-8 text-center">
              <h2 className="text-5xl font-bold">100+</h2>
              <p className="mt-3">विकासकामे</p>
            </div>

            <div className="bg-orange-500 text-white rounded-3xl p-8 text-center">
              <h2 className="text-5xl font-bold">50+</h2>
              <p className="mt-3">रस्ते प्रकल्प</p>
            </div>

            <div className="bg-orange-500 text-white rounded-3xl p-8 text-center">
              <h2 className="text-5xl font-bold">25+</h2>
              <p className="mt-3">पाणी योजना</p>
            </div>

            <div className="bg-orange-500 text-white rounded-3xl p-8 text-center">
              <h2 className="text-5xl font-bold">15+</h2>
              <p className="mt-3">सार्वजनिक उद्याने</p>
            </div>

          </div>

        </div>
      </section>

      {/* Projects */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-14">
            <h2 className="text-5xl font-bold text-gray-800">
              प्रमुख विकासकामे
            </h2>

            <p className="text-gray-600 mt-4">
              नागरिकांच्या हितासाठी राबविण्यात आलेल्या विविध योजना
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

            {projects.map((project, index) => (
              <div
                key={index}
                className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition duration-300 hover:-translate-y-2"
              >
                <img
                  src={project.image}
                  alt=""
                  className="h-64 w-full object-cover"
                />

                <div className="p-6">
                  <h3 className="text-2xl font-bold text-orange-500 mb-3">
                    {project.title}
                  </h3>

                  <p className="text-gray-600">
                    {project.description}
                  </p>
                </div>
              </div>
            ))}

          </div>

        </div>
      </section>

      {/* Ongoing Projects */}
      <section className="py-20 bg-white">

        <div className="max-w-5xl mx-auto px-6">

          <h2 className="text-center text-5xl font-bold text-gray-800 mb-14">
            सुरू असलेली कामे
          </h2>

          <div className="space-y-6">

            {ongoingProjects.map((item, index) => (
              <div
                key={index}
                className="flex items-center gap-5 bg-orange-50 p-6 rounded-2xl"
              >
                <div className="w-12 h-12 rounded-full bg-orange-500 text-white flex items-center justify-center font-bold">
                  {index + 1}
                </div>

                <h3 className="text-xl font-semibold text-gray-800">
                  {item}
                </h3>
              </div>
            ))}

          </div>

        </div>

      </section>

      {/* CTA */}
      <section className="py-24 bg-gradient-to-r from-orange-600 to-orange-500 text-white">

        <div className="max-w-5xl mx-auto text-center px-6">

          <h2 className="text-5xl font-bold mb-6">
            विकासाच्या प्रवासात सहभागी व्हा
          </h2>

          <p className="text-xl mb-10">
            आपल्या परिसराच्या विकासासाठी सूचना, तक्रारी किंवा अभिप्राय द्या.
          </p>

          <button className="bg-white text-orange-600 px-10 py-4 rounded-full text-lg font-bold hover:scale-105 transition">
            संपर्क करा
          </button>

        </div>

      </section>

    </div>
  );
};

export default Vikaskame;

