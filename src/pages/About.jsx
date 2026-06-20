import PageHeader from '../components/Common/PageHeader';
import PageContainer from '../components/Common/PageContainer';
import Card from '../components/Common/Card';
import { useApp } from '../context/AppContext';
import { ABOUT_PAGE } from '../utils/content';
import {
  User,
  Briefcase,
  HeartHandshake,
  Award,
  Flag,
  Calendar,
  MapPin,
  Star,
  TrendingUp,
  Users,
  Building2,
  Heart,
  Shield,
  Target,
  Sparkles,
} from 'lucide-react';

export default function About() {
  const { l } = useApp();

  // Achievements data
  const achievements = [
    {
      title: "नागरिक सेवा",
      description: "नागरिकांच्या समस्या समजून घेऊन त्यांचे निराकरण करण्यासाठी सातत्याने प्रयत्न.",
      icon: <Users size={32} className="text-orange-500" />,
    },
    {
      title: "विकासकामे",
      description: "रस्ते, पाणीपुरवठा, स्वच्छता आणि सार्वजनिक सुविधांच्या विकासासाठी कार्य.",
      icon: <Building2 size={32} className="text-green-500" />,
    },
    {
      title: "महिला सक्षमीकरण",
      description: "महिला बचत गट, आरोग्य शिबिरे आणि सामाजिक उपक्रमांना प्रोत्साहन.",
      icon: <Heart size={32} className="text-red-500" />,
    },
    {
      title: "जनसंपर्क",
      description: "नागरिकांशी थेट संवाद आणि त्यांच्या प्रश्नांवर त्वरित कार्यवाही.",
      icon: <Shield size={32} className="text-blue-500" />,
    },
  ];

  const leadershipPoints = [
    {
      title: "नागरिकांशी नाळ",
      description: "जनतेशी सतत संपर्क ठेवून त्यांच्या समस्या समजून घेणे आणि त्यांचे निराकरण करणे.",
      icon: <Users size={28} className="text-white" />,
    },
    {
      title: "विकासाचा ध्यास",
      description: "शहरातील मूलभूत सुविधांच्या विकासासाठी सातत्याने प्रयत्न.",
      icon: <Target size={28} className="text-white" />,
    },
    {
      title: "सामाजिक बांधिलकी",
      description: "महिला, युवक आणि ज्येष्ठ नागरिकांसाठी विविध उपक्रमांचे आयोजन.",
      icon: <HeartHandshake size={28} className="text-white" />,
    },
  ];

  return (
    <>
      {/* Hero Section - Override default PageHeader with custom design */}
      <section className="relative bg-gradient-to-r from-orange-600 via-orange-500 to-red-500 py-16 md:py-20 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-64 h-64 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
        </div>
        <div className="relative max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 font-devanagari">
            {l(ABOUT_PAGE.title)}
          </h1>
          <p className="text-base md:text-lg lg:text-xl text-white/90 max-w-3xl mx-auto font-devanagari">
            {l(ABOUT_PAGE.subtitle)}
          </p>
        </div>
      </section>

      {/* Biography Section */}
      <section className="py-16 bg-gradient-to-b from-gray-50 to-white">
        <PageContainer>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Image Section */}
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-orange-500 to-red-500 rounded-3xl blur-2xl opacity-20 group-hover:opacity-30 transition-opacity duration-500"></div>
              <div className="relative bg-white rounded-3xl shadow-2xl overflow-hidden border-4 border-white">
                <img
                  src="/assets/images/shalini-tai.png"
                  alt="शालिनी ताई गुजर"
                  className="w-full h-auto object-cover hover:scale-105 transition-transform duration-500"
                  onError={(e) => {
                    e.target.src = "https://via.placeholder.com/600x400?text=शालिनी+ताई+गुजर";
                  }}
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-6">
                  <p className="text-white font-semibold text-lg">शालिनी ताई गुजर</p>
                  <p className="text-white/80 text-sm">समाजसेविका & राजकारणी</p>
                </div>
              </div>
            </div>

            {/* Content Section */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-orange-100 rounded-2xl">
                  <User className="text-orange-500" size={32} />
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-800 font-devanagari">
                  जीवन परिचय
                </h2>
              </div>

              <p className="text-base md:text-lg text-gray-600 leading-relaxed mb-4">
                शालिनी ताई गुजर या पिंपरी-चिंचवड परिसरातील एक सक्रिय सामाजिक
                व राजकीय नेत्या म्हणून ओळखल्या जातात. नागरिकांच्या प्रश्नांना
                प्राधान्य देत विकासकामे आणि जनसेवा यासाठी त्यांनी सातत्याने
                कार्य केले आहे.
              </p>

              <p className="text-base md:text-lg text-gray-600 leading-relaxed mb-6">
                जनतेशी थेट संवाद, समस्यांचे त्वरित निराकरण आणि विकासाभिमुख
                दृष्टीकोन यामुळे त्यांनी नागरिकांचा विश्वास संपादन केला आहे.
              </p>

              {/* Quick Info Grid */}
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                  <Calendar size={20} className="text-orange-500" />
                  <div>
                    <p className="text-xs text-gray-500">जन्म तारीख</p>
                    <p className="text-sm font-semibold text-gray-800">१५ ऑगस्ट, १९६५</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                  <MapPin size={20} className="text-orange-500" />
                  <div>
                    <p className="text-xs text-gray-500">मूळ स्थान</p>
                    <p className="text-sm font-semibold text-gray-800">पिंपरी-चिंचवड</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                  <Briefcase size={20} className="text-orange-500" />
                  <div>
                    <p className="text-xs text-gray-500">सेवा काळ</p>
                    <p className="text-sm font-semibold text-gray-800">२५+ वर्षे</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                  <Star size={20} className="text-orange-500" />
                  <div>
                    <p className="text-xs text-gray-500">प्रमुख पुरस्कार</p>
                    <p className="text-sm font-semibold text-gray-800">राष्ट्रीय पुरस्कार</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </PageContainer>
      </section>

      {/* Introduction Card - From original About page */}
      <PageContainer className="space-y-6 sm:space-y-8">
        <Card className="p-5 sm:p-6 md:p-8">
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 leading-relaxed">
            {l(ABOUT_PAGE.intro)}
          </p>
        </Card>
      </PageContainer>

      {/* Vision & Mission Section - From original About page */}
      <PageContainer>
        <section id="vision" className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          <Card className="p-5 sm:p-6 md:p-8 border-l-4 border-accent">
            <h2 className="text-lg sm:text-xl font-bold text-primary dark:text-white mb-3 font-devanagari">
              {l(ABOUT_PAGE.vision.title)}
            </h2>
            <ul className="space-y-2">
              {ABOUT_PAGE.vision.items.map((item) => (
                <li
                  key={l(item)}
                  className="flex gap-2 text-sm sm:text-base text-gray-600 dark:text-gray-400"
                >
                  <span className="text-accent shrink-0">✓</span>
                  <span className="font-devanagari">{l(item)}</span>
                </li>
              ))}
            </ul>
          </Card>
          <Card className="p-5 sm:p-6 md:p-8 border-l-4 border-primary">
            <h2 className="text-lg sm:text-xl font-bold text-primary dark:text-white mb-3 font-devanagari">
              {l(ABOUT_PAGE.mission.title)}
            </h2>
            <ul className="space-y-2">
              {ABOUT_PAGE.mission.items.map((item) => (
                <li
                  key={l(item)}
                  className="flex gap-2 text-sm sm:text-base text-gray-600 dark:text-gray-400"
                >
                  <span className="text-accent shrink-0">✓</span>
                  <span className="font-devanagari">{l(item)}</span>
                </li>
              ))}
            </ul>
          </Card>
        </section>
      </PageContainer>

      {/* Political Journey Section */}
      <section className="py-16 bg-white">
        <PageContainer>
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-3 bg-orange-100 px-6 py-3 rounded-full mb-4">
              <Briefcase className="text-orange-500" size={28} />
              <span className="text-orange-600 font-semibold text-lg">राजकीय प्रवास</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 font-devanagari">
              माझा <span className="text-orange-500">राजकीय प्रवास</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-orange-500 to-red-500 mx-auto mt-4 rounded-full"></div>
          </div>

          <div className="bg-gradient-to-r from-orange-50 to-red-50 p-8 md:p-10 rounded-3xl shadow-lg border border-orange-100">
            <p className="text-base md:text-lg text-gray-700 leading-relaxed">
              शालिनी ताई गुजर यांनी स्थानिक स्वराज्य संस्थांमधून नागरिकांच्या
              प्रश्नांवर काम करत आपला राजकीय प्रवास घडवला. विकासकामे,
              सार्वजनिक सुविधा आणि नागरिकांच्या हिताच्या विषयांवर सातत्याने
              पाठपुरावा करून त्यांनी प्रभावी नेतृत्व सिद्ध केले आहे.
            </p>
          </div>
        </PageContainer>
      </section>

      {/* Social Work / Achievements Section */}
      <section className="py-16 bg-gray-50">
        <PageContainer>
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-3 bg-orange-100 px-6 py-3 rounded-full mb-4">
              <HeartHandshake className="text-orange-500" size={28} />
              <span className="text-orange-600 font-semibold text-lg">समाजसेवा कार्य</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 font-devanagari">
              प्रमुख <span className="text-orange-500">समाजसेवा उपक्रम</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-orange-500 to-red-500 mx-auto mt-4 rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {achievements.map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 group border border-gray-100"
              >
                <div className="mb-4 p-3 bg-orange-50 rounded-xl inline-block group-hover:scale-110 transition-transform duration-300">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-3 font-devanagari">
                  {item.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </PageContainer>
      </section>

      {/* Leadership Section */}
      <section className="py-16 bg-gradient-to-r from-orange-600 via-orange-500 to-red-500 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-72 h-72 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
        </div>
        <PageContainer>
          <div className="text-center mb-10 relative z-10">
            <div className="inline-flex items-center gap-3 bg-white/20 backdrop-blur-sm px-6 py-3 rounded-full mb-4">
              <Flag className="text-white" size={28} />
              <span className="text-white font-semibold text-lg">नेतृत्व प्रवास</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-white font-devanagari">
              नेतृत्वाची <span className="text-yellow-300">प्रमुख वैशिष्ट्ये</span>
            </h2>
            <div className="w-24 h-1 bg-yellow-300 mx-auto mt-4 rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-3 gap-8 relative z-10">
            {leadershipPoints.map((point, index) => (
              <div
                key={index}
                className="bg-white/10 backdrop-blur-md rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 border border-white/20"
              >
                <div className="mb-4 p-3 bg-white/20 rounded-xl inline-block">
                  {point.icon}
                </div>
                <h3 className="text-2xl font-bold text-white mb-3 font-devanagari">
                  {point.title}
                </h3>
                <p className="text-white/80 leading-relaxed">
                  {point.description}
                </p>
              </div>
            ))}
          </div>
        </PageContainer>
      </section>

      {/* Awards Section */}
      <section className="py-16 bg-white">
        <PageContainer>
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-3 bg-orange-100 px-6 py-3 rounded-full mb-4">
              <Award className="text-orange-500" size={28} />
              <span className="text-orange-600 font-semibold text-lg">पुरस्कार व सन्मान</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 font-devanagari">
              प्राप्त <span className="text-orange-500">पुरस्कार</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-orange-500 to-red-500 mx-auto mt-4 rounded-full"></div>
          </div>

          <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-3xl shadow-xl p-8 md:p-12 text-center border border-amber-100">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-orange-100 rounded-full mb-6">
              <Award size={40} className="text-orange-500" />
            </div>
            <p className="text-lg md:text-xl text-gray-700 leading-relaxed max-w-3xl mx-auto">
              सामाजिक कार्य, नागरिक सेवा आणि विकासकामांमधील योगदानासाठी
              विविध सामाजिक संस्था आणि नागरिकांकडून सन्मानित.
            </p>
            <div className="flex justify-center gap-2 mt-6">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={20} className="fill-current text-yellow-400" />
              ))}
            </div>
          </div>
        </PageContainer>
      </section>
    </>
  );
}