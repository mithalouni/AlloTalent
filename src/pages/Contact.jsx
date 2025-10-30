import { useState } from 'react';
import Header from '../components/Header';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    subject: '',
    message: ''
  });

  const [errors, setErrors] = useState({
    name: false,
    email: false,
    subject: false,
    message: false
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: false
      });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validate required fields
    const newErrors = {
      name: !formData.name.trim(),
      email: !formData.email.trim(),
      subject: !formData.subject,
      message: !formData.message.trim()
    };

    setErrors(newErrors);

    // Check if there are any errors
    if (Object.values(newErrors).some(error => error)) {
      return;
    }

    // In a real application, you would send this data to your backend
    console.log('Form submitted:', formData);
    setSubmitted(true);

    // Reset form after 3 seconds
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: '',
        email: '',
        company: '',
        subject: '',
        message: ''
      });
    }, 3000);
  };

  return (
    <div className="bg-[#ffffff] min-h-screen">
      <Header />

      <div
        className="pt-[100px] pb-[60px] flex flex-col gap-0 items-center justify-start min-h-screen"
        style={{
          background: "url(/background1.png) center",
          backgroundSize: "cover",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div className="pt-[60px] pr-14 pl-14 flex flex-row gap-[80px] items-start justify-center w-full max-w-[1300px]">
          {/* Left Form Section */}
          <div className="bg-[#ffffff] rounded-3xl pt-[50px] pr-[50px] pb-[50px] pl-[50px] flex flex-col gap-8 items-start justify-start w-[600px] shadow-lg">
            <div className="flex flex-col gap-4 items-start justify-start w-full">
              <div className="text-[#0e0e11] text-left font-['Inter-Regular',_sans-serif] text-[42px] leading-[52px] font-normal">
                Get in Touch
              </div>

              <div className="text-[#3b3b38] text-left font-['Inter-Regular',_sans-serif] text-[16px] leading-[26px] font-normal">
                Have questions about AlloTalent? We'd love to hear from you. Fill out the form below and our team will get back to you as soon as possible.
              </div>
            </div>

            {submitted && (
              <div className="w-full bg-green-50 border-l-4 border-green-400 p-4 rounded">
                <p className="text-green-800 font-medium">
                  Thank you! Your message has been sent successfully. We'll get back to you soon.
                </p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="flex flex-col gap-6 items-start justify-start w-full">
              <div className="flex flex-col gap-2 items-start justify-start w-full">
                <label className="text-[#0e0e11] text-left font-['Inter-Regular',_sans-serif] text-[16px] leading-[24px] font-normal">
                  Full Name*
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className={`w-full px-0 py-2 border-b-2 ${
                    errors.name ? 'border-[#d32f2f]' : 'border-[#e0e0e0]'
                  } focus:border-[#0e0e11] focus:outline-none transition-colors bg-transparent`}
                  placeholder="John Doe"
                />
                {errors.name && (
                  <p className="text-[#d32f2f] text-left font-['Inter-Regular',_sans-serif] text-[12px] leading-[16px]">
                    Please complete this required field.
                  </p>
                )}
              </div>

              <div className="flex flex-col gap-2 items-start justify-start w-full">
                <label className="text-[#0e0e11] text-left font-['Inter-Regular',_sans-serif] text-[16px] leading-[24px] font-normal">
                  Email Address*
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={`w-full px-0 py-2 border-b-2 ${
                    errors.email ? 'border-[#d32f2f]' : 'border-[#e0e0e0]'
                  } focus:border-[#0e0e11] focus:outline-none transition-colors bg-transparent`}
                  placeholder="john@company.com"
                />
                {errors.email && (
                  <p className="text-[#d32f2f] text-left font-['Inter-Regular',_sans-serif] text-[12px] leading-[16px]">
                    Please complete this required field.
                  </p>
                )}
              </div>

              <div className="flex flex-col gap-2 items-start justify-start w-full">
                <label className="text-[#0e0e11] text-left font-['Inter-Regular',_sans-serif] text-[16px] leading-[24px] font-normal">
                  Company Name
                </label>
                <input
                  type="text"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  className="w-full px-0 py-2 border-b-2 border-[#e0e0e0] focus:border-[#0e0e11] focus:outline-none transition-colors bg-transparent"
                  placeholder="Your Company"
                />
              </div>

              <div className="flex flex-col gap-2 items-start justify-start w-full">
                <label className="text-[#0e0e11] text-left font-['Inter-Regular',_sans-serif] text-[16px] leading-[24px] font-normal">
                  Subject*
                </label>
                <div className="relative w-full">
                  <select
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className={`w-full px-0 py-2 border-b-2 ${
                      errors.subject ? 'border-[#d32f2f]' : 'border-[#e0e0e0]'
                    } focus:border-[#0e0e11] focus:outline-none transition-colors bg-transparent appearance-none cursor-pointer text-[#0e0e11] font-['Inter-Regular',_sans-serif] text-[16px]`}
                  >
                    <option value="">Select a subject</option>
                    <option value="general">General Inquiry</option>
                    <option value="demo">Request a Demo</option>
                    <option value="support">Technical Support</option>
                    <option value="pricing">Pricing Information</option>
                    <option value="partnership">Partnership Opportunities</option>
                    <option value="other">Other</option>
                  </select>
                  <div className="absolute right-0 top-1/2 transform -translate-y-1/2 pointer-events-none">
                    <svg width="12" height="8" viewBox="0 0 12 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M1 1L6 6L11 1" stroke="#0e0e11" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                </div>
                {errors.subject && (
                  <p className="text-[#d32f2f] text-left font-['Inter-Regular',_sans-serif] text-[12px] leading-[16px]">
                    Please complete this required field.
                  </p>
                )}
              </div>

              <div className="flex flex-col gap-2 items-start justify-start w-full">
                <label className="text-[#0e0e11] text-left font-['Inter-Regular',_sans-serif] text-[16px] leading-[24px] font-normal">
                  Message*
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="6"
                  className={`w-full px-0 py-2 border-b-2 ${
                    errors.message ? 'border-[#d32f2f]' : 'border-[#e0e0e0]'
                  } focus:border-[#0e0e11] focus:outline-none transition-colors bg-transparent resize-none`}
                  placeholder="Tell us more about your inquiry..."
                />
                {errors.message && (
                  <p className="text-[#d32f2f] text-left font-['Inter-Regular',_sans-serif] text-[12px] leading-[16px]">
                    Please complete this required field.
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="bg-[#0e0e11] rounded-[100px] border-solid border-[#0e0e11] border-2 pt-[14px] pr-[32px] pb-[14px] pl-[32px] cursor-pointer hover:bg-[#404040] transition-colors w-full"
              >
                <span className="text-[#ffffff] text-center font-medium text-[16px] leading-[24px]">
                  Send Message
                </span>
              </button>
            </form>
          </div>

          {/* Right Content Section */}
          <div className="flex flex-col gap-8 items-start justify-start flex-1">
            <div className="flex flex-col gap-4 items-start justify-start">
              <div className="text-[#0e0e11] text-left font-['Inter-Regular',_sans-serif] text-[48px] leading-[58px] font-normal">
                Contact AlloTalent
              </div>

              <div className="text-[#0e0e11] text-left font-['Inter-Regular',_sans-serif] text-[18px] leading-[28px] font-normal">
                We're here to help you transform your hiring process with AI-powered interviews. Our team is ready to answer your questions and provide personalized support.
              </div>
            </div>

            <div className="flex flex-col gap-4 items-start justify-start w-full">
              <div className="text-[#0e0e11] text-left font-['Inter-Medium',_sans-serif] text-[24px] leading-[32px] font-medium mb-2">
                Why Choose AlloTalent?
              </div>

              <div className="bg-[rgba(255,255,255,0.8)] rounded-2xl p-6 flex flex-row gap-4 items-start justify-start w-full shadow-md">
                <div className="bg-[#ffdad2] rounded-xl p-3 flex items-center justify-center shrink-0">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" stroke="#0e0e11" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <div className="flex flex-col gap-2 items-start justify-start flex-1">
                  <div className="text-[#0e0e11] text-left font-['Inter-Medium',_sans-serif] text-[18px] leading-[24px] font-medium">
                    50%+ Reduction in Time-to-Hire
                  </div>
                  <div className="text-[#3b3b38] text-left font-['Inter-Regular',_sans-serif] text-[16px] leading-[24px] font-normal">
                    Accelerate your hiring process and fill positions faster with AI-powered interviews.
                  </div>
                </div>
              </div>

              <div className="bg-[rgba(255,255,255,0.8)] rounded-2xl p-6 flex flex-row gap-4 items-start justify-start w-full shadow-md">
                <div className="bg-[#ffdad2] rounded-xl p-3 flex items-center justify-center shrink-0">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM10 17L5 12L6.41 10.59L10 14.17L17.59 6.58L19 8L10 17Z" fill="#0e0e11"/>
                  </svg>
                </div>
                <div className="flex flex-col gap-2 items-start justify-start flex-1">
                  <div className="text-[#0e0e11] text-left font-['Inter-Medium',_sans-serif] text-[18px] leading-[24px] font-medium">
                    10x Team Productivity
                  </div>
                  <div className="text-[#3b3b38] text-left font-['Inter-Regular',_sans-serif] text-[16px] leading-[24px] font-normal">
                    Free up your recruitment team to focus on strategic tasks while AlloTalent handles initial interviews.
                  </div>
                </div>
              </div>

              <div className="bg-[rgba(255,255,255,0.8)] rounded-2xl p-6 flex flex-row gap-4 items-start justify-start w-full shadow-md">
                <div className="bg-[#ffdad2] rounded-xl p-3 flex items-center justify-center shrink-0">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M16 21V19C16 17.9391 15.5786 16.9217 14.8284 16.1716C14.0783 15.4214 13.0609 15 12 15H5C3.93913 15 2.92172 15.4214 2.17157 16.1716C1.42143 16.9217 1 17.9391 1 19V21" stroke="#0e0e11" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M8.5 11C10.7091 11 12.5 9.20914 12.5 7C12.5 4.79086 10.7091 3 8.5 3C6.29086 3 4.5 4.79086 4.5 7C4.5 9.20914 6.29086 11 8.5 11Z" stroke="#0e0e11" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M17 11L19 13L23 9" stroke="#0e0e11" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <div className="flex flex-col gap-2 items-start justify-start flex-1">
                  <div className="text-[#0e0e11] text-left font-['Inter-Medium',_sans-serif] text-[18px] leading-[24px] font-medium">
                    Eliminate Unconscious Bias
                  </div>
                  <div className="text-[#3b3b38] text-left font-['Inter-Regular',_sans-serif] text-[16px] leading-[24px] font-normal">
                    Ensure fair and objective evaluation of every candidate with standardized AI interviews.
                  </div>
                </div>
              </div>

              <div className="bg-[rgba(255,255,255,0.8)] rounded-2xl p-6 flex flex-row gap-4 items-start justify-start w-full shadow-md">
                <div className="bg-[#ffdad2] rounded-xl p-3 flex items-center justify-center shrink-0">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 2V6M12 18V22M4.93 4.93L7.76 7.76M16.24 16.24L19.07 19.07M2 12H6M18 12H22M4.93 19.07L7.76 16.24M16.24 7.76L19.07 4.93" stroke="#0e0e11" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <circle cx="12" cy="12" r="3" stroke="#0e0e11" strokeWidth="2"/>
                  </svg>
                </div>
                <div className="flex flex-col gap-2 items-start justify-start flex-1">
                  <div className="text-[#0e0e11] text-left font-['Inter-Medium',_sans-serif] text-[18px] leading-[24px] font-medium">
                    24/7 Candidate Availability
                  </div>
                  <div className="text-[#3b3b38] text-left font-['Inter-Regular',_sans-serif] text-[16px] leading-[24px] font-normal">
                    Allow candidates to interview at their convenience, improving candidate experience and reach.
                  </div>
                </div>
              </div>

              <div className="bg-[rgba(255,255,255,0.8)] rounded-2xl p-6 flex flex-row gap-4 items-start justify-start w-full shadow-md">
                <div className="bg-[#ffdad2] rounded-xl p-3 flex items-center justify-center shrink-0">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="#0e0e11" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M2 17L12 22L22 17" stroke="#0e0e11" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M2 12L12 17L22 12" stroke="#0e0e11" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <div className="flex flex-col gap-2 items-start justify-start flex-1">
                  <div className="text-[#0e0e11] text-left font-['Inter-Medium',_sans-serif] text-[18px] leading-[24px] font-medium">
                    80% Cost Savings Per Interview
                  </div>
                  <div className="text-[#3b3b38] text-left font-['Inter-Regular',_sans-serif] text-[16px] leading-[24px] font-normal">
                    Dramatically reduce your recruitment costs while maintaining high-quality candidate screening.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
