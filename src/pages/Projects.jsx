import React, { useState } from "react";

const Vikaskame = () => {
  const [flippedCards, setFlippedCards] = useState({});

  const projects = [
    {
      id: 1,
      title: "रस्ते विकास",
      image: "/assets/vikas/road.png",
      fullDescription: "50+ किमी रस्त्यांचे काम पूर्ण. नवीन सिमेंट काँक्रीट रस्ते, डांबरीकरण, रस्त्याच्या कडेला पादचारी मार्ग, सोलर स्ट्रीट लाइट्स आणि भिंतींवर चित्रकला. यामुळे वाहतूक सुरळीत झाली आणि परिसराचे सौंदर्य वाढले.",
    },
    {
      id: 2,
      title: "पाणीपुरवठा",
      image: "/assets/vikas/pani.png",
      fullDescription: "25+ नवीन जलवाहिन्या बसविण्यात आल्या. पाणी शुद्धीकरण केंद्रे उभारण्यात आली. 10,000+ घरांपर्यंत पाणीपुरवठा विस्तारित. पाणी साठवण टाक्यांचे आधुनिकीकरण. गावागावांमध्ये नळ जोडणी.",
    },
    {
      id: 3,
      title: "स्वच्छता अभियान",
      image: "/assets/vikas/clean.png",
      fullDescription: "घरोघरी कचरा गोळा करण्याची यंत्रणा. वेस्ट-टू-वेल्थ प्रकल्प. 100+ सामुदायिक शौचालये बांधण्यात आली. प्लास्टिक बंदीची जनजागृती. स्वच्छता रथ आणि नियमित मोहीम.",
    },
    {
      id: 4,
      title: "उद्याने व सार्वजनिक ठिकाणे",
      image: "/assets/vikas/garden.png",
      fullDescription: "15+ नवीन उद्याने विकसित. मुलांसाठी खेळाची साधने, ज्येष्ठांसाठी योगा स्थळे, फुलांची रोपे, झाडे, पथदिवे, बसण्याची व्यवस्था, फवारे आणि व्यायामशाळा सुविधा.",
    },
    {
      id: 5,
      title: "स्मार्ट सिटी उपक्रम",
      image: "/assets/vikas/smartcity.png",
      fullDescription: "सीसीटीव्ही कॅमेरे बसविण्यात आले. स्मार्ट स्ट्रीट लाइट्स, वायफाय हॉटस्पॉट्स, डिजिटल साईनेज बोर्ड, ऑनलाइन तक्रार निवारण प्रणाली, मोबाइल ॲप, आणि सार्वजनिक ठिकाणी डिजिटल स्क्रीन.",
    },
    {
      id: 6,
      title: "नागरिक सुविधा",
      image: "/assets/vikas/nagrik.png",
      fullDescription: "10+ सामुदायिक सभागृहे बांधण्यात आली. आधुनिक बसथांबे, पादचारी मार्ग, सार्वजनिक शौचालये, पिण्याच्या पाण्याची सोय, वृद्धाश्रम, बालवाडी आणि सामाजिक सभागृहे.",
    },
  ];

  const ongoingProjects = [
    { id: 1, name: "नवीन रस्ते विकास प्रकल्प", description: "15 किमी नवीन सिमेंट काँक्रीट रस्ते बांधकाम प्रगतीपथावर." },
    { id: 2, name: "जलवाहिनी सुधारणा योजना", description: "जुन्या जलवाहिन्यांचे आधुनिकीकरण आणि नवीन विस्तार." },
    { id: 3, name: "स्मार्ट स्ट्रीट लाईट प्रकल्प", description: "सोलर स्ट्रीट लाईट्स बसविण्याचे काम सुरू." },
    { id: 4, name: "हरित उद्यान विकास योजना", description: "5 नवीन हरित उद्यानांचा विकास सुरू आहे." },
  ];

  const handleCardClick = (id) => {
    setFlippedCards((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <div className="bg-gray-50">

      {/* Hero Section */}
      <section className="relative h-[70vh] flex items-center justify-center">
        <img
          src="/images/development-banner.jpg"
          alt="Development Banner"
          className="absolute inset-0 w-full h-full object-cover"
          onError={(e) => {
            e.target.src = "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1920&h=800&fit=crop";
          }}
        />

        <div className="absolute inset-0 bg-black/60"></div>

        <div className="relative z-10 text-center text-white px-6 max-w-6xl mx-auto">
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
            <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-2xl p-6 text-center shadow-lg hover:scale-105 transition-transform duration-300">
              <h2 className="text-4xl font-bold">100+</h2>
              <p className="mt-2">विकासकामे</p>
            </div>

            <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-2xl p-6 text-center shadow-lg hover:scale-105 transition-transform duration-300">
              <h2 className="text-4xl font-bold">50+</h2>
              <p className="mt-2">रस्ते प्रकल्प</p>
            </div>

            <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-2xl p-6 text-center shadow-lg hover:scale-105 transition-transform duration-300">
              <h2 className="text-4xl font-bold">25+</h2>
              <p className="mt-2">पाणी योजना</p>
            </div>

            <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-2xl p-6 text-center shadow-lg hover:scale-105 transition-transform duration-300">
              <h2 className="text-4xl font-bold">15+</h2>
              <p className="mt-2">सार्वजनिक उद्याने</p>
            </div>
          </div>
        </div>
      </section>

      {/* Projects - Flip Cards with Larger Images */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800">
              प्रमुख विकासकामे
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-orange-500 to-red-500 mx-auto mt-4 rounded-full"></div>
            <p className="text-gray-600 mt-4 text-lg">
              कार्डवर क्लिक करा अधिक माहितीसाठी
            </p>
          </div>

          {/* Two columns grid */}
          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project) => (
              <div
                key={project.id}
                className="relative h-[450px] cursor-pointer"
                onClick={() => handleCardClick(project.id)}
              >
                <div
                  className={`relative w-full h-full transition-all duration-700 transform-gpu preserve-3d ${
                    flippedCards[project.id] ? "rotate-y-180" : ""
                  }`}
                  style={{ transformStyle: "preserve-3d" }}
                >
                  {/* Front Side - Only Image */}
                  <div
                    className="absolute w-full h-full backface-hidden rounded-2xl overflow-hidden shadow-xl bg-white"
                    style={{ backfaceVisibility: "hidden" }}
                  >
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        const defaultImages = {
                          1: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800&h=600&fit=crop",
                          2: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800&h=600&fit=crop",
                          3: "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=800&h=600&fit=crop",
                          4: "https://images.unsplash.com/photo-1587923623987-c7e4083beb23?w=800&h=600&fit=crop",
                          5: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=800&h=600&fit=crop",
                          6: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=800&h=600&fit=crop",
                        };
                        e.target.src = defaultImages[project.id];
                      }}
                    />
                    {/* Overlay with title */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">
                        {project.title}
                      </h3>
                      <div className="text-orange-300 text-sm font-semibold flex items-center gap-2">
                        <span>क्लिक करा</span>
                        <span className="text-lg">⟳</span>
                        <span>अधिक माहिती</span>
                      </div>
                    </div>
                  </div>

                  {/* Back Side - Description */}
                  <div
                    className="absolute w-full h-full backface-hidden rounded-2xl overflow-hidden shadow-xl bg-gradient-to-br from-orange-500 to-red-500 text-white p-6 rotate-y-180"
                    style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
                  >
                    <div className="flex flex-col h-full">
                      <div className="flex justify-between items-start mb-4">
                        <h3 className="text-2xl md:text-3xl font-bold">{project.title}</h3>
                        <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center text-white">
                          ✓
                        </div>
                      </div>
                      <div className="flex-1 overflow-y-auto pr-2">
                        <p className="text-white/95 text-base md:text-lg leading-relaxed">
                          {project.fullDescription}
                        </p>
                      </div>
                      <div className="mt-6 pt-4 border-t border-white/30 text-center text-white/80 text-sm">
                        परत क्लिक करा
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ongoing Projects */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800">
              सुरू असलेली कामे
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-orange-500 to-red-500 mx-auto mt-4 rounded-full"></div>
            <p className="text-gray-600 mt-4 text-lg">
              प्रगतीपथावरील महत्वपूर्ण प्रकल्प
            </p>
          </div>

          <div className="space-y-4">
            {ongoingProjects.map((item) => (
              <div
                key={item.id}
                className="bg-gradient-to-r from-orange-50 to-red-50 p-5 rounded-xl hover:shadow-lg transition-all duration-300 group"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-r from-orange-500 to-red-500 text-white flex items-center justify-center font-bold text-lg shadow-md group-hover:scale-110 transition-transform duration-300">
                    {item.id}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-800">
                      {item.name}
                    </h3>
                    <p className="text-gray-600 text-sm mt-1">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-orange-600 via-orange-500 to-red-500 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-72 h-72 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-72 h-72 bg-white rounded-full blur-3xl"></div>
        </div>
        
        <div className="max-w-4xl mx-auto text-center px-6 relative z-10">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            विकासाच्या प्रवासात सहभागी व्हा
          </h2>
          <p className="text-lg md:text-xl mb-8">
            आपल्या परिसराच्या विकासासाठी सूचना, तक्रारी किंवा अभिप्राय द्या.
          </p>
          <button className="bg-white text-orange-600 px-8 py-3 rounded-full text-base font-bold hover:scale-105 transition-all duration-300 shadow-lg">
            संपर्क करा
          </button>
        </div>
      </section>

      {/* Custom CSS for 3D Flip */}
      <style jsx>{`
        .preserve-3d {
          transform-style: preserve-3d;
        }
        
        .backface-hidden {
          backface-visibility: hidden;
        }
        
        .rotate-y-180 {
          transform: rotateY(180deg);
        }
      `}</style>
    </div>
  );
};

export default Vikaskame;