import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import PageHeader from '../components/Common/PageHeader';
import PageContainer from '../components/Common/PageContainer';
import { GALLERY_PAGE } from '../utils/content';
import { useApp } from '../context/AppContext';

// Import Historical Images
import shaniwarWada from '/assets/images/gallery/historical/shaniwar-wada.png';
import agaKhanPalace from '/assets/images/gallery/historical/aga-khan-palace.png';
import lalMahal from '/assets/images/gallery/historical/lal-mahal.png';

// Import Fort Images
import sinhagadFort from '/assets/images/gallery/forts/sinhagad-fort.png';
import rajgadFort from '/assets/images/gallery/forts/rajgad-fort.png';

// Import Temple Images
import dagdushethTemple from '/assets/images/gallery/temples/dagdusheth-temple.png';
import pataleshwarCave from '/assets/images/gallery/temples/pataleshwar-cave.png';

// Import Spiritual Images
import oshoAshram from '/assets/images/gallery/spiritual/osho-ashram.png';

// Import Educational Images
import puneUniversity from '/assets/images/gallery/educational/pune-university.png';

// Import Park Images
import katrajPark from '/assets/images/gallery/parks/katraj-park.png';

// Import Cityscape Images
import puneSkyline from '/assets/images/gallery/cityscape/pune-skyline.png';

// Import Culture Images
import puneStreetFood from '/assets/images/gallery/culture/pune-street-food.png';

// Gallery items organized by category with local images
const GALLERY_ITEMS = [
  // Historical Category
  {
    id: 1,
    title: { en: 'Shaniwar Wada', mr: 'शनिवार वाडा' },
    category: { en: 'Historical', mr: 'ऐतिहासिक' },
    image: shaniwarWada,
    description: { en: 'Historic fortification in Pune', mr: 'पुण्यातील ऐतिहासिक किल्ला' }
  },
  {
    id: 2,
    title: { en: 'Aga Khan Palace', mr: 'आगा खान पॅलेस' },
    category: { en: 'Historical', mr: 'ऐतिहासिक' },
    image: agaKhanPalace,
    description: { en: 'Important landmark in Indian freedom struggle', mr: 'भारतीय स्वातंत्र्य लढ्यातील महत्त्वाचे ठिकाण' }
  },
  {
    id: 3,
    title: { en: 'Lal Mahal', mr: 'लाल महाल' },
    category: { en: 'Historical', mr: 'ऐतिहासिक' },
    image: lalMahal,
    description: { en: 'Historic palace of Chhatrapati Shivaji Maharaj', mr: 'छत्रपती शिवाजी महाराजांचा ऐतिहासिक महाल' }
  },

  // Forts Category
  {
    id: 4,
    title: { en: 'Sinhagad Fort', mr: 'सिंहगड किल्ला' },
    category: { en: 'Fort', mr: 'किल्ला' },
    image: sinhagadFort,
    description: { en: 'Hill fortress known for Battle of Sinhagad', mr: 'सिंहगडच्या लढाईसाठी प्रसिद्ध डोंगराळ किल्ला' }
  },
  {
    id: 5,
    title: { en: 'Rajgad Fort', mr: 'राजगड किल्ला' },
    category: { en: 'Fort', mr: 'किल्ला' },
    image: rajgadFort,
    description: { en: 'Capital of Maratha Empire', mr: 'मराठा साम्राज्याची राजधानी' }
  },

  // Temples Category
  {
    id: 6,
    title: { en: 'Dagdusheth Halwai Ganpati', mr: 'दगडूशेठ हलवाई गणपती' },
    category: { en: 'Temple', mr: 'मंदिर' },
    image: dagdushethTemple,
    description: { en: 'Famous Ganesha temple in Pune', mr: 'पुण्यातील प्रसिद्ध गणेश मंदिर' }
  },
  {
    id: 7,
    title: { en: 'Pataleshwar Cave Temple', mr: 'पाताळेश्वर गुहा मंदिर' },
    category: { en: 'Temple', mr: 'मंदिर' },
    image: pataleshwarCave,
    description: { en: 'Ancient rock-cut cave temple', mr: 'प्राचीन दगडात कोरलेले गुहा मंदिर' }
  },

  // Spiritual Category
  {
    id: 8,
    title: { en: 'Osho Ashram', mr: 'ओशो आश्रम' },
    category: { en: 'Spiritual', mr: 'आध्यात्मिक' },
    image: oshoAshram,
    description: { en: 'International meditation resort', mr: 'आंतरराष्ट्रीय ध्यान केंद्र' }
  },

  // Educational Category
  {
    id: 9,
    title: { en: 'Pune University', mr: 'पुणे विद्यापीठ' },
    category: { en: 'Educational', mr: 'शैक्षणिक' },
    image: puneUniversity,
    description: { en: 'One of India\'s premier educational institutions', mr: 'भारतातील प्रमुख शैक्षणिक संस्था' }
  },

  // Parks Category
  {
    id: 10,
    title: { en: 'Katraj Snake Park', mr: 'कात्रज सर्प उद्यान' },
    category: { en: 'Park', mr: 'उद्यान' },
    image: katrajPark,
    description: { en: 'Zoological park and snake sanctuary', mr: 'प्राणीसंग्रहालय आणि सर्प अभयारण्य' }
  },

  // Cityscape Category
  {
    id: 11,
    title: { en: 'Pune City Skyline', mr: 'पुणे शहर' },
    category: { en: 'Cityscape', mr: 'शहर दृश्य' },
    image: puneSkyline,
    description: { en: 'Modern Pune city view', mr: 'आधुनिक पुणे शहराचे दृश्य' }
  },

  // Culture Category
  {
    id: 12,
    title: { en: 'Pune Street Food', mr: 'पुणे स्ट्रीट फूड' },
    category: { en: 'Culture', mr: 'संस्कृती' },
    image: puneStreetFood,
    description: { en: 'Famous street food of Pune', mr: 'पुण्याचे प्रसिद्ध स्ट्रीट फूड' }
  }
];

// Get unique categories for filter
const UNIQUE_CATEGORIES = ['all', ...new Set(GALLERY_ITEMS.map(item => item.category.en))];

export default function Gallery() {
  const { l, language } = useApp();
  const [selected, setSelected] = useState(null);
  const [category, setCategory] = useState('all');

  const categories = useMemo(() => {
    if (category === 'all') {
      return ['all', ...UNIQUE_CATEGORIES.filter(c => c !== 'all')];
    }
    return UNIQUE_CATEGORIES;
  }, [language]);

  const filtered = useMemo(() => {
    if (category === 'all') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category.en === category || item.category.mr === category);
  }, [category, language]);

  // Get category display name
  const getCategoryDisplayName = (cat) => {
    if (cat === 'all') return l({ en: 'All Photos', mr: 'सर्व फोटो' });
    const categoryItem = GALLERY_ITEMS.find(item => item.category.en === cat);
    return categoryItem ? l(categoryItem.category) : cat;
  };

  return (
    <>
      <PageHeader title={l(GALLERY_PAGE.title)} subtitle={l(GALLERY_PAGE.subtitle)} />

      <PageContainer>
        {/* Category Filter Buttons */}
        <div className="flex flex-wrap gap-2 mb-6 sm:mb-8 justify-center">
          {UNIQUE_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 touch-manipulation font-marathi ${
                category === cat
                  ? 'bg-primary text-white shadow-md'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
              }`}
            >
              {getCategoryDisplayName(cat)}
            </button>
          ))}
        </div>

        {/* Category-wise Gallery Sections */}
        {category === 'all' ? (
          // Show grouped by category when "All Photos" is selected
          <>
            {UNIQUE_CATEGORIES.filter(c => c !== 'all').map((cat) => {
              const categoryItems = GALLERY_ITEMS.filter(item => item.category.en === cat);
              if (categoryItems.length === 0) return null;
              
              return (
                <div key={cat} className="mb-12">
                  <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4 font-marathi border-b-2 border-primary inline-block pb-2">
                    {getCategoryDisplayName(cat)}
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5 mt-4">
                    {categoryItems.map((item, i) => (
                      <motion.button
                        key={item.id}
                        type="button"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{ delay: i * 0.05, duration: 0.4 }}
                        onClick={() => setSelected(item)}
                        className="relative group overflow-hidden rounded-xl shadow-md hover:shadow-xl transition-all duration-300 aspect-[4/3] focus:ring-2 focus:ring-primary focus:outline-none w-full touch-manipulation"
                      >
                        <img
                          src={item.image}
                          alt={l(item.title)}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                          loading="lazy"
                        />
                        {/* Gradient Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        
                        {/* Content Overlay */}
                        <div className="absolute inset-x-0 bottom-0 p-3 sm:p-4 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                          <div className="text-left">
                            <p className="text-white font-semibold text-sm sm:text-base break-words font-marathi">
                              {l(item.title)}
                            </p>
                            <p className="text-gray-200 text-xs mt-0.5 font-marathi">
                              {l(item.category)}
                            </p>
                          </div>
                        </div>
                        
                        {/* Category Badge */}
                        <div className="absolute top-2 left-2 bg-black/60 backdrop-blur-sm px-2 py-1 rounded-md">
                          <span className="text-white text-xs font-marathi">{l(item.category)}</span>
                        </div>
                      </motion.button>
                    ))}
                  </div>
                </div>
              );
            })}
          </>
        ) : (
          // Show single category view
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5">
            {filtered.map((item, i) => (
              <motion.button
                key={item.id}
                type="button"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: i * 0.05, duration: 0.4 }}
                onClick={() => setSelected(item)}
                className="relative group overflow-hidden rounded-xl shadow-md hover:shadow-xl transition-all duration-300 aspect-[4/3] focus:ring-2 focus:ring-primary focus:outline-none w-full touch-manipulation"
              >
                <img
                  src={item.image}
                  alt={l(item.title)}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                />
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                {/* Content Overlay */}
                <div className="absolute inset-x-0 bottom-0 p-3 sm:p-4 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <div className="text-left">
                    <p className="text-white font-semibold text-sm sm:text-base break-words font-marathi">
                      {l(item.title)}
                    </p>
                    <p className="text-gray-200 text-xs mt-0.5 font-marathi">
                      {l(item.category)}
                    </p>
                  </div>
                </div>
                
                {/* Category Badge */}
                <div className="absolute top-2 left-2 bg-black/60 backdrop-blur-sm px-2 py-1 rounded-md">
                  <span className="text-white text-xs font-marathi">{l(item.category)}</span>
                </div>
              </motion.button>
            ))}
          </div>
        )}

        {/* Empty State */}
        {filtered.length === 0 && category !== 'all' && (
          <div className="text-center py-12">
            <p className="text-gray-500 dark:text-gray-400 font-marathi">
              {l({ en: 'No images found in this category.', mr: 'या श्रेणीत कोणतीही प्रतिमा सापडली नाही.' })}
            </p>
          </div>
        )}
      </PageContainer>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-3 sm:p-4"
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", damping: 25 }}
              className="relative w-full max-w-5xl max-h-[90vh] flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="absolute -top-12 right-0 sm:-top-12 sm:right-0 z-10 bg-black/50 hover:bg-black/70 text-white w-10 h-10 rounded-full flex items-center justify-center text-xl transition-all duration-200 touch-manipulation"
                aria-label="Close"
              >
                ✕
              </button>
              
              {/* Navigation Buttons */}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  const currentIndex = filtered.findIndex(item => item.id === selected.id);
                  const prevIndex = (currentIndex - 1 + filtered.length) % filtered.length;
                  setSelected(filtered[prevIndex]);
                }}
                className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white w-10 h-10 rounded-full flex items-center justify-center text-2xl transition-all duration-200 touch-manipulation z-10"
                aria-label="Previous"
              >
                ‹
              </button>
              
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  const currentIndex = filtered.findIndex(item => item.id === selected.id);
                  const nextIndex = (currentIndex + 1) % filtered.length;
                  setSelected(filtered[nextIndex]);
                }}
                className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white w-10 h-10 rounded-full flex items-center justify-center text-2xl transition-all duration-200 touch-manipulation z-10"
                aria-label="Next"
              >
                ›
              </button>
              
              {/* Image */}
              <img
                src={selected.image}
                alt={l(selected.title)}
                className="w-full max-h-[75vh] object-contain rounded-lg shadow-2xl"
              />
              
              {/* Caption */}
              <div className="mt-4 text-center">
                <p className="text-white text-base sm:text-lg font-semibold break-words px-2 font-marathi">
                  {l(selected.title)}
                </p>
                <p className="text-gray-300 text-sm mt-1 font-marathi">
                  {l(selected.category)}
                </p>
                {selected.description && (
                  <p className="text-gray-400 text-xs mt-2 font-marathi">
                    {l(selected.description)}
                  </p>
                )}
              </div>
              
              {/* Counter */}
              <div className="absolute bottom-2 right-2 bg-black/50 px-2 py-1 rounded-md">
                <span className="text-white text-xs font-marathi">
                  {filtered.findIndex(item => item.id === selected.id) + 1} / {filtered.length}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}