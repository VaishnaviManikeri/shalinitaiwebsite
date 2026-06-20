import React, { useState, useEffect } from "react";
import {
  Users,
  Building2,
  Trophy,
  ChevronLeft,
  ChevronRight,
  Calendar,
  MapPin,
  Award,
  Star,
  TrendingUp,
  Heart,
  BookOpen,
  Plane,
  Send,
  Shield,
  Crown,
  Smile,
  Flag,
  Quote,
  ThumbsUp,
} from "lucide-react";

const Home = () => {
  const slides = [
    "/assets/images/hero11.png",
    "/assets/images/hero2.png",
    "/assets/images/hero33.png",
    "/assets/images/hero44.png",
  ];

  const [currentSlide, setCurrentSlide] = useState(0);
  const [currentServiceSlide, setCurrentServiceSlide] = useState(0);
  const [activeFeedbackIndex, setActiveFeedbackIndex] = useState(0);

  // Feedback data
  const feedbacks = [
    {
      name: "राजेश स.",
      location: "वाकड",
      feedback: "आमच्या भागात पाणीपुरवठ्याचा प्रश्न होता. मी सारथी हेल्पलाइनवर संपर्क केला आणि २४ तासांत काम झाले. एवढ्या लवकर प्रतिसाद मिळेल असं वाटलं नव्हतं. खूप समाधान वाटलं!",
      rating: 5,
    },
    {
      name: "पूजा म.",
      location: "निगडी",
      feedback: "सारथीवर तक्रार नोंदवणं खूप सोपं आहे. माझी तक्रार लक्षपूर्वक ऐकून घेतली गेली आणि योग्य ती कारवाईही झाली. ही खरोखर एक चांगली सुविधा आहे.",
      rating: 5,
    },
    {
      name: "सेंहा र.",
      location: "चिंचवड",
      feedback: "पिंपरी-चिंचवड महानगरपालिकेची सेवा खरोखर प्रशंसनीय आहे. त्यांच्या जलद प्रतिसादामुळे आमच्या परिसरातील समस्या लवकर सुटल्या. धन्यवाद!",
      rating: 5,
    },
  ];

  // Service sections data for slider
  const serviceSlides = [
    {
      title: "समाजसेवा व नागरिक संपर्क",
      count: "5",
      services: [
        "नागरिकांच्या समस्या ऐकून त्यांचे निराकरण",
        "जनसंपर्क कार्यालय व नागरिक सेवा केंद्र",
        "महिला व ज्येष्ठ नागरिकांसाठी विशेष उपक्रम",
      ],
      image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=800&h=500&fit=crop",
    },
    {
      title: "विकासकामे",
      count: "6",
      services: [
        "रस्ते विकास",
        "पाणीपुरवठा सुधारणा",
        "स्वच्छता व सार्वजनिक सुविधा",
        "परिसर सुशोभीकरण",
      ],
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=500&fit=crop",
    },
    {
      title: "महिला सक्षमीकरण व सामाजिक कार्यक्रम",
      count: "9",
      services: [
        "महिला बचत गटांना प्रोत्साहन",
        "कौशल्य विकास कार्यक्रम",
        "आरोग्य व जनजागृती शिबिरे",
      ],
      image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=800&h=500&fit=crop",
    },
    {
      title: "आरोग्य व शिक्षण",
      count: "4",
      services: [
        "मोफत आरोग्य तपासणी शिबिरे",
        "विद्यार्थ्यांसाठी शैक्षणिक साहित्य वाटप",
        "करिअर मार्गदर्शन कार्यक्रम",
      ],
      image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&h=500&fit=crop",
    },
  ];

  useEffect(() => {
    if (slides.length === 0) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [slides.length]);

  // Auto-slide for service slider
  useEffect(() => {
    const serviceInterval = setInterval(() => {
      setCurrentServiceSlide((prev) => (prev + 1) % serviceSlides.length);
    }, 5000);

    return () => clearInterval(serviceInterval);
  }, [serviceSlides.length]);

  // Auto-slide for feedback cards
  useEffect(() => {
    const feedbackInterval = setInterval(() => {
      setActiveFeedbackIndex((prev) => (prev + 1) % feedbacks.length);
    }, 6000);

    return () => clearInterval(feedbackInterval);
  }, [feedbacks.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) =>
      prev === 0 ? slides.length - 1 : prev - 1
    );
  };

  const handleFeedbackClick = (index) => {
    setActiveFeedbackIndex(index);
  };

  // Add animation styles
  useEffect(() => {
    const style = document.createElement('style');
    style.textContent = `
      @keyframes fadeInUp {
        from {
          opacity: 0;
          transform: translateY(30px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }
      
      @keyframes bounce {
        0%, 100% {
          transform: translateY(0);
        }
        50% {
          transform: translateY(-10px);
        }
      }
      
      @keyframes fadeIn {
        from {
          opacity: 0;
        }
        to {
          opacity: 1;
        }
      }
      
      @keyframes pulse {
        0%, 100% {
          transform: scale(1);
        }
        50% {
          transform: scale(1.05);
        }
      }
      
      .animate-fade-in-up {
        animation: fadeInUp 0.6s ease-out forwards;
        opacity: 0;
      }
      
      .animate-bounce-slow {
        animation: bounce 2s ease-in-out infinite;
      }
      
      .animate-fade-in {
        animation: fadeIn 0.8s ease-out forwards;
      }
      
      .animate-pulse-slow {
        animation: pulse 2s ease-in-out infinite;
      }
      
      .animation-delay-100 {
        animation-delay: 0.1s;
      }
      
      .animation-delay-200 {
        animation-delay: 0.2s;
      }
      
      .animation-delay-300 {
        animation-delay: 0.3s;
      }
    `;
    document.head.appendChild(style);
    
    return () => {
      document.head.removeChild(style);
    };
  }, []);

  return (
    <>
      {/* Hero Section with Slider */}
      <section className="relative min-h-screen overflow-visible">
        {/* Slider */}
        <div className="absolute inset-0">
          {slides.map((slide, index) => (
            <img
              key={index}
              src={slide}
              alt={`स्लाइड ${index + 1}`}
              className={`absolute inset-0 w-full h-full object-cover transition-all duration-1000 ${
                currentSlide === index
                  ? "opacity-100 scale-100"
                  : "opacity-0 scale-110"
              }`}
            />
          ))}

          {/* Overlay */}
          <div className="absolute inset-0 bg-black/60" />
        </div>

        {/* Hero Content */}
        <div className="relative z-20 flex items-center justify-center min-h-screen px-6 text-center">
          <div className="max-w-4xl">
            <h1 className="mb-6 text-4xl font-bold text-white md:text-7xl">
              सौ.शालिनीताई गुजर
            </h1>

            <p className="max-w-3xl mx-auto mb-8 text-lg text-gray-200 md:text-2xl">
              समाजकल्याण, विकासकामे आणि नागरिकांच्या उज्ज्वल भविष्यासाठी
              सातत्याने कार्यरत.
            </p>

            <div className="flex flex-wrap justify-center gap-4">
              <button className="px-8 py-3 font-semibold text-white transition bg-orange-500 rounded-full hover:bg-orange-600">
                अधिक माहिती
              </button>

              <button className="px-8 py-3 font-semibold text-white transition border border-white rounded-full hover:bg-white hover:text-black">
                संपर्क करा
              </button>
            </div>
          </div>
        </div>

        {/* Left Arrow */}
        <button
          type="button"
          onClick={prevSlide}
          className="absolute z-30 p-3 text-white -translate-y-1/2 rounded-full left-5 top-1/2 bg-white/20 backdrop-blur-md hover:bg-white/30"
        >
          <ChevronLeft size={30} />
        </button>

        {/* Right Arrow */}
        <button
          type="button"
          onClick={nextSlide}
          className="absolute z-30 p-3 text-white -translate-y-1/2 rounded-full right-5 top-1/2 bg-white/20 backdrop-blur-md hover:bg-white/30"
        >
          <ChevronRight size={30} />
        </button>

        {/* Dots */}
        <div className="absolute z-30 flex gap-3 -translate-x-1/2 left-1/2" style={{ bottom: "20px" }}>
          {slides.map((_, index) => (
            <button
              key={index}
              type="button"
              onClick={() => setCurrentSlide(index)}
              className={`h-3 w-3 rounded-full transition ${
                currentSlide === index ? "bg-orange-500" : "bg-white"
              }`}
            />
          ))}
        </div>
      </section>

      {/* Floating Cards Section - Services */}
      <section className="relative z-40 -mt-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            <div className="p-5 bg-white shadow-xl hover:shadow-2xl transition-shadow rounded-lg group animate-fade-in-up">
              <Heart size={40} className="mb-3 text-orange-500 group-hover:scale-110 transition-transform" />
              <h3 className="mb-2 text-xl font-bold">समाजसेवा</h3>
              <p className="text-gray-600">
                नागरिकांच्या समस्या सोडवण्यासाठी सातत्याने प्रयत्न.
              </p>
            </div>

            <div className="p-5 bg-white shadow-xl hover:shadow-2xl transition-shadow rounded-lg group animate-fade-in-up animation-delay-100">
              <Building2 size={40} className="mb-3 text-green-500 group-hover:scale-110 transition-transform" />
              <h3 className="mb-2 text-xl font-bold">विकासकामे</h3>
              <p className="text-gray-600">
                पायाभूत सुविधांच्या विकासासाठी कार्य.
              </p>
            </div>

            <div className="p-5 bg-white shadow-xl hover:shadow-2xl transition-shadow rounded-lg group animate-fade-in-up animation-delay-200">
              <Trophy size={40} className="mb-3 text-yellow-500 group-hover:scale-110 transition-transform" />
              <h3 className="mb-2 text-xl font-bold">नेतृत्व</h3>
              <p className="text-gray-600">
                प्रभावी नेतृत्व आणि जनसेवा.
              </p>
            </div>

            <div className="p-5 bg-white shadow-xl hover:shadow-2xl transition-shadow rounded-lg group animate-fade-in-up animation-delay-300">
              <BookOpen size={40} className="mb-3 text-blue-500 group-hover:scale-110 transition-transform" />
              <h3 className="mb-2 text-xl font-bold">शिक्षण</h3>
              <p className="text-gray-600">
                विद्यार्थ्यांसाठी विविध उपक्रम.
              </p>
            </div>

            <div className="p-5 bg-white shadow-xl hover:shadow-2xl transition-shadow rounded-lg group animate-fade-in-up">
              <Building2 size={40} className="mb-3 text-purple-500 group-hover:scale-110 transition-transform" />
              <h3 className="mb-2 text-xl font-bold">आरोग्य</h3>
              <p className="text-gray-600">
                आरोग्य सुविधा सुधारण्यासाठी प्रयत्न.
              </p>
            </div>

            <div className="p-5 bg-white shadow-xl hover:shadow-2xl transition-shadow rounded-lg group animate-fade-in-up animation-delay-100">
              <Star size={40} className="mb-3 text-red-500 group-hover:scale-110 transition-transform" />
              <h3 className="mb-2 text-xl font-bold">महिला सक्षमीकरण</h3>
              <p className="text-gray-600">
                महिलांच्या प्रगतीसाठी विविध योजना.
              </p>
            </div>

            <div className="p-5 bg-white shadow-xl hover:shadow-2xl transition-shadow rounded-lg group animate-fade-in-up animation-delay-200">
              <Users size={40} className="mb-3 text-cyan-500 group-hover:scale-110 transition-transform" />
              <h3 className="mb-2 text-xl font-bold">युवा विकास</h3>
              <p className="text-gray-600">
                युवकांसाठी रोजगार व प्रशिक्षण.
              </p>
            </div>

            <div className="p-5 bg-white shadow-xl hover:shadow-2xl transition-shadow rounded-lg group animate-fade-in-up animation-delay-300">
              <TrendingUp size={40} className="mb-3 text-indigo-500 group-hover:scale-110 transition-transform" />
              <h3 className="mb-2 text-xl font-bold">सामाजिक उपक्रम</h3>
              <p className="text-gray-600">
                समाजहितासाठी विविध कार्यक्रम.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Spacing */}
      <div className="h-16"></div>

      {/* Professional Profile Section */}
      <section className="relative z-30 px-6 pb-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto">
          <div className="bg-white rounded-2xl shadow-2xl overflow-hidden border border-gray-100">
            <div className="flex flex-col md:flex-row">
              {/* Left Side - Image */}
              <div className="md:w-2/5 bg-gradient-to-br from-orange-50 to-red-50 p-8 flex items-center justify-center">
                <div className="relative">
                  <div className="absolute inset-0 bg-orange-500 rounded-full blur-3xl opacity-20 animate-pulse"></div>
                  <img
                    src="/assets/images/shalini-tai.png"
                    alt="सौ.शालिनीताई गुजर"
                    className="relative w-64 h-64 md:w-80 md:h-80 rounded-full object-cover border-4 border-orange-500 shadow-2xl mx-auto hover:scale-105 transition-transform duration-300"
                    onError={(e) => {
                      e.target.src = "https://via.placeholder.com/320x320?text=शालिनी+ताई+गुजर";
                    }}
                  />
                  <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-orange-500 to-red-500 text-white px-4 py-1 rounded-full text-sm font-semibold whitespace-nowrap shadow-lg">
                    समाजसेविका & राजकारणी
                  </div>
                </div>
              </div>

              {/* Right Side - Information */}
              <div className="md:w-3/5 p-8 md:p-10">
                <div className="mb-6">
                  <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">
                    सौ.शालिनीताई गुजर
                  </h2>
                  <p className="text-orange-500 text-lg font-semibold">
                    Shalini Tai Gujar
                  </p>
                  <div className="w-20 h-1 bg-gradient-to-r from-orange-500 to-red-500 mt-3 rounded-full"></div>
                </div>

                <p className="text-gray-600 text-base md:text-lg leading-relaxed mb-6">
                  समाजकल्याण, विकासकामे आणि नागरिकांच्या उज्ज्वल भविष्यासाठी 
                  सातत्याने कार्यरत. प्रभावी नेतृत्व आणि जनसेवेच्या माध्यमातून 
                  पिंपरी-चिंचवड शहराच्या विकासात महत्त्वपूर्ण योगदान.
                </p>

                {/* Key Info Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                  <div className="flex items-center space-x-3 space-x-reverse p-3 bg-gray-50 rounded-lg hover:bg-orange-50 transition-colors">
                    <Calendar className="w-5 h-5 text-orange-500 flex-shrink-0" />
                    <div>
                      <p className="text-gray-500 text-xs">जन्म तारीख</p>
                      <p className="text-gray-800 font-medium">१५ ऑगस्ट, १९६५</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3 space-x-reverse p-3 bg-gray-50 rounded-lg hover:bg-orange-50 transition-colors">
                    <MapPin className="w-5 h-5 text-orange-500 flex-shrink-0" />
                    <div>
                      <p className="text-gray-500 text-xs">मूळ स्थान</p>
                      <p className="text-gray-800 font-medium">पिंपरी-चिंचवड, महाराष्ट्र</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3 space-x-reverse p-3 bg-gray-50 rounded-lg hover:bg-orange-50 transition-colors">
                    <Award className="w-5 h-5 text-orange-500 flex-shrink-0" />
                    <div>
                      <p className="text-gray-500 text-xs">प्रमुख पुरस्कार</p>
                      <p className="text-gray-800 font-medium">राष्ट्रीय पुरस्कार विजेती</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3 space-x-reverse p-3 bg-gray-50 rounded-lg hover:bg-orange-50 transition-colors">
                    <TrendingUp className="w-5 h-5 text-orange-500 flex-shrink-0" />
                    <div>
                      <p className="text-gray-500 text-xs">सेवा काळ</p>
                      <p className="text-gray-800 font-medium">२५+ वर्षे</p>
                    </div>
                  </div>
                </div>

                {/* Achievements Section */}
                <div className="bg-gradient-to-r from-orange-50 to-red-50 rounded-lg p-4 mb-6">
                  <h4 className="text-gray-800 font-semibold mb-3 flex items-center gap-2">
                    <Star className="w-4 h-4 text-orange-500" />
                    प्रमुख कार्य व उपलब्धी
                  </h4>
                  <div className="space-y-2">
                    <div className="flex items-start space-x-2 space-x-reverse">
                      <div className="w-1.5 h-1.5 bg-orange-500 rounded-full mt-2"></div>
                      <p className="text-gray-600 text-sm">प्रभावी नेतृत्व आणि जनसेवा</p>
                    </div>
                    <div className="flex items-start space-x-2 space-x-reverse">
                      <div className="w-1.5 h-1.5 bg-orange-500 rounded-full mt-2"></div>
                      <p className="text-gray-600 text-sm">पायाभूत सुविधांच्या विकासासाठी कार्य</p>
                    </div>
                    <div className="flex items-start space-x-2 space-x-reverse">
                      <div className="w-1.5 h-1.5 bg-orange-500 rounded-full mt-2"></div>
                      <p className="text-gray-600 text-sm">महिला सक्षमीकरणासाठी विविध योजना</p>
                    </div>
                    <div className="flex items-start space-x-2 space-x-reverse">
                      <div className="w-1.5 h-1.5 bg-orange-500 rounded-full mt-2"></div>
                      <p className="text-gray-600 text-sm">विद्यार्थ्यांसाठी शैक्षणिक उपक्रम</p>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap gap-3">
                  <button className="px-6 py-2 bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white font-semibold rounded-lg transition duration-200 shadow-md hover:shadow-xl">
                    अधिक माहिती
                  </button>
                  <button className="px-6 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold rounded-lg transition duration-200 border border-gray-300">
                    संपर्क करा
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Simple & Clear Slogans Section */}
      <section className="relative z-30 py-16 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">
             सौ.शालिनी ताईंच्या <span className="text-orange-500">विचारांची ओळख</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-orange-500 to-red-500 mx-auto rounded-full"></div>
          </div>

          <div className="space-y-4">
            {[
              "आमच्या शहराची नागरिक सेविका – सौ.शालिनीताई गुजर",
              "जनसेवेसाठी सदैव तत्पर – सौ.शालिनीताई गुजर",
              "नागरिकांच्या विश्वासाचे नाव – सौ.शालिनीताई गुजर",
              "विकास, विश्वास आणि जनसेवा – सौ.शालिनीताई गुजर",
              "आमच्या शहराच्या विकासाची शिल्पकार – सौ.शालिनीताई गुजर",
              "नागरिकांच्या सुखदुःखात सदैव सोबत – सौ.शालिनीताई गुजर",
              "शहर विकासासाठी कटिबद्ध नेतृत्व – सौ.शालिनीताई गुजर",
              "आमच्या शहराची अभिमानास्पद जननेत्या – सौ.शालिनीताई गुजर",
            ].map((slogan, index) => (
              <div
                key={index}
                className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl hover:shadow-lg transition-all duration-300 group animate-fade-in-up"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-r from-orange-500 to-red-500 flex items-center justify-center shadow-md group-hover:scale-110 transition-transform duration-300 animate-bounce-slow">
                    <Plane size={24} className="text-white" />
                  </div>
                </div>
                <div className="flex-1">
                  <p className="text-gray-700 font-medium text-base md:text-lg leading-relaxed">
                    {slogan}
                  </p>
                </div>
                <div className="flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center">
                    <Send size={16} className="text-orange-500" />
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-10 pt-6 border-t border-gray-200">
            <div className="inline-flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center animate-pulse">
                <Plane size={16} className="text-orange-500" />
              </div>
              <p className="text-gray-600 italic">
                "जनतेचा विश्वास हीच माझी सर्वात मोठी शक्ती आहे"
              </p>
              <div className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center animate-pulse">
                <Plane size={16} className="text-orange-500" />
              </div>
            </div>
            <p className="text-orange-500 font-semibold mt-2">- सौ.शालिनीताई गुजर</p>
          </div>
        </div>
      </section>

      {/* Simple Single Image Slider Section */}
      <section className="relative z-30 py-20 px-6 bg-gradient-to-br from-gray-900 to-gray-800">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-orange-500/20 backdrop-blur-sm px-4 py-2 rounded-full mb-4">
              <Star className="w-5 h-5 text-orange-400" />
              <span className="text-orange-400 font-semibold">आमची सेवा</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              सौ.शालिनीताई गुजर <span className="text-orange-400">सेवा उपक्रम</span>
            </h2>
            <p className="text-gray-300 max-w-2xl mx-auto">
              समाजसेवा, विकासकामे, महिला सक्षमीकरण आणि आरोग्य शिक्षणाचे विविध उपक्रम
            </p>
          </div>

          <div className="relative max-w-4xl mx-auto">
            <div className="relative overflow-hidden rounded-2xl shadow-2xl">
              <img
                src={serviceSlides[currentServiceSlide].image}
                alt={serviceSlides[currentServiceSlide].title}
                className="w-full h-[400px] md:h-[500px] object-cover transition-all duration-500 animate-fade-in"
              />
              
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>
              
              <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 text-white">
                <div className="flex items-center gap-3 mb-3">
                  <span className="bg-orange-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                    {serviceSlides[currentServiceSlide].count} उपक्रम
                  </span>
                </div>
                <h3 className="text-2xl md:text-3xl font-bold mb-4">
                  {serviceSlides[currentServiceSlide].title}
                </h3>
                <div className="space-y-2">
                  {serviceSlides[currentServiceSlide].services.map((service, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 bg-orange-400 rounded-full"></div>
                      <p className="text-gray-200 text-sm md:text-base">{service}</p>
                    </div>
                  ))}
                </div>
                <button className="mt-4 px-6 py-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-lg transition duration-200">
                  अधिक माहिती
                </button>
              </div>
            </div>

            <div className="flex justify-center gap-2 mt-6">
              {serviceSlides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentServiceSlide(index)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    currentServiceSlide === index
                      ? "w-8 bg-orange-500"
                      : "w-2 bg-gray-400 hover:bg-gray-300"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* लोकांच्या प्रतिक्रिया Section - People's Feedback Section */}
      <section className="relative z-30 py-20 px-6 bg-gradient-to-br from-orange-50 to-red-50">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-orange-500/20 backdrop-blur-sm px-4 py-2 rounded-full mb-4">
              <ThumbsUp className="w-5 h-5 text-orange-500" />
              <span className="text-orange-600 font-semibold">नागरिकांचे मत</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              लोकांच्या <span className="text-orange-500">प्रतिक्रिया</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-orange-500 to-red-500 mx-auto rounded-full"></div>
            <p className="text-gray-600 max-w-2xl mx-auto mt-4">
              आमच्या सेवांबद्दल नागरिकांची मते आणि अनुभव
            </p>
          </div>

          {/* Feedback Cards Slider */}
          <div className="relative max-w-5xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {feedbacks.map((feedback, index) => (
                <div
                  key={index}
                  onClick={() => handleFeedbackClick(index)}
                  className={`cursor-pointer transition-all duration-500 rounded-2xl shadow-lg overflow-hidden transform hover:scale-105 ${
                    activeFeedbackIndex === index
                      ? "bg-gradient-to-br from-orange-500 to-red-500 text-white scale-105 shadow-2xl"
                      : "bg-white text-gray-800 hover:shadow-xl"
                  }`}
                >
                  {/* Quote Icon */}
                  <div className="p-6">
                    <div className="flex justify-between items-start mb-4">
                      <Quote 
                        size={40} 
                        className={`${
                          activeFeedbackIndex === index 
                            ? "text-white/30" 
                            : "text-orange-200"
                        }`}
                      />
                      <div className="flex gap-1">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            size={16}
                            className={`fill-current ${
                              activeFeedbackIndex === index
                                ? "text-yellow-300"
                                : "text-yellow-400"
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                    
                    {/* Feedback Text */}
                    <p className={`text-base leading-relaxed mb-6 ${
                      activeFeedbackIndex === index 
                        ? "text-white/90" 
                        : "text-gray-600"
                    }`}>
                      “{feedback.feedback}”
                    </p>
                    
                    {/* User Info */}
                    <div className="border-t pt-4">
                      <h3 className={`font-bold text-lg ${
                        activeFeedbackIndex === index 
                          ? "text-white" 
                          : "text-gray-800"
                      }`}>
                        {feedback.name}
                      </h3>
                      <p className={`text-sm ${
                        activeFeedbackIndex === index 
                          ? "text-white/70" 
                          : "text-gray-500"
                      }`}>
                        ({feedback.location})
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Navigation Dots */}
            <div className="flex justify-center gap-2 mt-8">
              {feedbacks.map((_, index) => (
                <button
                  key={index}
                  onClick={() => handleFeedbackClick(index)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    activeFeedbackIndex === index
                      ? "w-8 bg-orange-500"
                      : "w-2 bg-gray-400 hover:bg-gray-500"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Footer Note */}
          <div className="text-center mt-12 pt-6 border-t border-gray-300/30">
           
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;