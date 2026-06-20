import { useState } from 'react';
import toast from 'react-hot-toast';
import PageHeader from '../components/Common/PageHeader';
import PageContainer from '../components/Common/PageContainer';
import Card from '../components/Common/Card';
import Button from '../components/Common/Button';
import { SITE } from '../utils/constants';
import { CONTACT_PAGE } from '../utils/content';
import { useApp } from '../context/AppContext';

export default function Contact() {
  const { l } = useApp();
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error(l({ en: 'Please fill all required fields', mr: 'कृपया सर्व आवश्यक माहिती भरा' }));
      return;
    }
    setLoading(true);
    // Simulate API call
    await new Promise((r) => setTimeout(r, 1000));
    toast.success(l({ en: 'Message sent successfully!', mr: 'संदेश यशस्वीरित्या पाठवला!' }));
    setForm({ name: '', email: '', message: '' });
    setLoading(false);
  };

  const inputClass =
    'w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all bg-white dark:bg-gray-800 dark:border-gray-600 dark:text-white text-base font-marathi';

  return (
    <>
      <PageHeader 
        title={l(CONTACT_PAGE.title)} 
        subtitle={l(CONTACT_PAGE.subtitle)} 
      />

      <PageContainer>
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Contact Form - Main Content */}
            <div className="lg:col-span-2">
              <Card className="p-6 md:p-8">
                <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-6 font-marathi">
                  {l({ en: 'Send us a Message', mr: 'आम्हाला संदेश पाठवा' })}
                </h2>
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 font-marathi">
                      {l({ en: 'Full Name', mr: 'पूर्ण नाव' })} <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      placeholder={l({ en: 'Your name', mr: 'आपले नाव' })}
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className={inputClass}
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 font-marathi">
                      {l({ en: 'Email Address', mr: 'ईमेल पत्ता' })} <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      placeholder={l({ en: 'your@email.com', mr: 'आपला ईमेल' })}
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className={inputClass}
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 font-marathi">
                      {l({ en: 'Message', mr: 'संदेश' })} <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      rows={5}
                      placeholder={l({ en: 'How can we help you?', mr: 'आम्ही कशी मदत करू शकतो?' })}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className={`${inputClass} resize-y min-h-[120px]`}
                      required
                    />
                  </div>
                  
                  <Button 
                    type="submit" 
                    disabled={loading} 
                    className="w-full md:w-auto px-8 py-3 text-base font-marathi"
                  >
                    {loading ? (
                      <span className="flex items-center justify-center gap-2">
                        <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
                        {l({ en: 'Sending...', mr: 'पाठवत आहे...' })}
                      </span>
                    ) : (
                      l({ en: 'Send Message', mr: 'संदेश पाठवा' })
                    )}
                  </Button>
                </form>
              </Card>
            </div>

            {/* Contact Information - Sidebar */}
            <div className="lg:col-span-1">
              <div className="space-y-6">
                <Card className="p-6">
                  <h3 className="text-lg font-bold text-primary dark:text-primary-400 mb-4 font-marathi">
                    {l({ en: 'Contact Info', mr: 'संपर्क माहिती' })}
                  </h3>
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <svg className="w-5 h-5 text-primary mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      <div>
                        <p className="font-medium text-gray-800 dark:text-white font-marathi">
                          {l({ en: 'Address', mr: 'पत्ता' })}
                        </p>
                        <p className="text-gray-600 dark:text-gray-400 text-sm font-marathi">
                          Pune, Maharashtra, India
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-3">
                      <svg className="w-5 h-5 text-primary mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                      <div>
                        <p className="font-medium text-gray-800 dark:text-white font-marathi">
                          {l({ en: 'Email', mr: 'ईमेल' })}
                        </p>
                        <p className="text-gray-600 dark:text-gray-400 text-sm font-marathi">
                          info@puneplatform.com
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-3">
                      <svg className="w-5 h-5 text-primary mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18v-5a2 2 0 00-2-2H8a2 2 0 00-2 2v5m12 0v-5a2 2 0 00-2-2h-2a2 2 0 00-2 2v5M6 6h12M8 3v3m8-3v3" />
                      </svg>
                      <div>
                        <p className="font-medium text-gray-800 dark:text-white font-marathi">
                          {l({ en: 'Office Hours', mr: 'कार्यालयीन वेळा' })}
                        </p>
                        <p className="text-gray-600 dark:text-gray-400 text-sm font-marathi">
                          {l(SITE.officeHours)}
                        </p>
                      </div>
                    </div>
                  </div>
                </Card>

                <Card className="p-6">
                  <h3 className="text-lg font-bold text-primary dark:text-primary-400 mb-4 font-marathi">
                    {l({ en: 'Follow Us', mr: 'आमच्याशी कनेक्ट व्हा' })}
                  </h3>
                  <div className="flex gap-4">
                    <a href="#" className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center hover:bg-primary hover:text-white transition-all">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"/>
                      </svg>
                    </a>
                    <a href="#" className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center hover:bg-primary hover:text-white transition-all">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 0021.683-11.183c0-.21 0-.42-.02-.63A9.935 9.935 0 0024 4.59z"/>
                      </svg>
                    </a>
                    <a href="#" className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center hover:bg-primary hover:text-white transition-all">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z"/>
                      </svg>
                    </a>
                  </div>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </PageContainer>
    </>
  );
}