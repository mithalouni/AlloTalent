import { useState } from "react";
import Header from "../components/Header";

export default function BookDemo() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    role: 'Accountant'
  });

  const [errors, setErrors] = useState({
    firstName: false,
    lastName: false,
    email: false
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
      firstName: !formData.firstName.trim(),
      lastName: !formData.lastName.trim(),
      email: !formData.email.trim()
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
        firstName: '',
        lastName: '',
        email: '',
        role: 'Accountant'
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
              <div className="flex flex-col gap-0 items-start justify-start">
                <div className="text-[#0e0e11] text-left font-['Inter-Regular',_sans-serif] text-[32px] leading-[42px] font-normal">
                  See what it's like to be in the interview
                </div>
                <div className="text-[#0e0e11] text-left font-['Inter-Regular',_sans-serif] text-[32px] leading-[42px] font-normal">
                  seat with AlloTalent.
                </div>
              </div>

              <div className="text-[#0e0e11] text-left font-['Inter-Regular',_sans-serif] text-[18px] leading-[28px] font-normal">
                Fill out the form to start.
              </div>
            </div>

            {submitted && (
              <div className="w-full bg-green-50 border-l-4 border-green-400 p-4 rounded">
                <p className="text-green-800 font-medium">
                  Thank you! We'll be in touch soon.
                </p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="flex flex-col gap-6 items-start justify-start w-full">
              <div className="flex flex-row gap-4 items-start justify-start w-full">
                <div className="flex flex-col gap-2 items-start justify-start flex-1">
                  <label className="text-[#0e0e11] text-left font-['Inter-Regular',_sans-serif] text-[16px] leading-[24px] font-normal">
                    First name*
                  </label>
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    className={`w-full px-0 py-2 border-b-2 ${
                      errors.firstName ? 'border-[#d32f2f]' : 'border-[#e0e0e0]'
                    } focus:border-[#0e0e11] focus:outline-none transition-colors bg-transparent`}
                  />
                  {errors.firstName && (
                    <p className="text-[#d32f2f] text-left font-['Inter-Regular',_sans-serif] text-[12px] leading-[16px]">
                      Please complete this required field.
                    </p>
                  )}
                </div>

                <div className="flex flex-col gap-2 items-start justify-start flex-1">
                  <label className="text-[#0e0e11] text-left font-['Inter-Regular',_sans-serif] text-[16px] leading-[24px] font-normal">
                    Last name*
                  </label>
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    className={`w-full px-0 py-2 border-b-2 ${
                      errors.lastName ? 'border-[#d32f2f]' : 'border-[#e0e0e0]'
                    } focus:border-[#0e0e11] focus:outline-none transition-colors bg-transparent`}
                  />
                  {errors.lastName && (
                    <p className="text-[#d32f2f] text-left font-['Inter-Regular',_sans-serif] text-[12px] leading-[16px]">
                      Please complete this required field.
                    </p>
                  )}
                </div>
              </div>

              <div className="flex flex-col gap-2 items-start justify-start w-full">
                <label className="text-[#0e0e11] text-left font-['Inter-Regular',_sans-serif] text-[16px] leading-[24px] font-normal">
                  Business email*
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={`w-full px-0 py-2 border-b-2 ${
                    errors.email ? 'border-[#d32f2f]' : 'border-[#e0e0e0]'
                  } focus:border-[#0e0e11] focus:outline-none transition-colors bg-transparent`}
                />
                {errors.email && (
                  <p className="text-[#d32f2f] text-left font-['Inter-Regular',_sans-serif] text-[12px] leading-[16px]">
                    Please complete this required field.
                  </p>
                )}
              </div>

              <div className="flex flex-col gap-2 items-start justify-start w-full">
                <label className="text-[#0e0e11] text-left font-['Inter-Regular',_sans-serif] text-[16px] leading-[24px] font-normal">
                  Role
                </label>
                <div className="relative w-full">
                  <select
                    name="role"
                    value={formData.role}
                    onChange={handleChange}
                    className="w-full px-0 py-2 border-b-2 border-[#e0e0e0] focus:border-[#0e0e11] focus:outline-none transition-colors bg-transparent appearance-none cursor-pointer text-[#0e0e11] font-['Inter-Regular',_sans-serif] text-[16px]"
                  >
                    <option value="Accountant">Accountant</option>
                    <option value="Software Engineer">Software Engineer</option>
                    <option value="Product Manager">Product Manager</option>
                    <option value="Data Analyst">Data Analyst</option>
                    <option value="Marketing Manager">Marketing Manager</option>
                    <option value="Sales Representative">Sales Representative</option>
                    <option value="HR Manager">HR Manager</option>
                    <option value="Designer">Designer</option>
                    <option value="Other">Other</option>
                  </select>
                  <div className="absolute right-0 top-1/2 transform -translate-y-1/2 pointer-events-none">
                    <svg width="12" height="8" viewBox="0 0 12 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M1 1L6 6L11 1" stroke="#0e0e11" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                </div>
              </div>

              <button
                type="submit"
                className="bg-[#0e0e11] rounded-[100px] border-solid border-[#0e0e11] border-2 pt-[14px] pr-[32px] pb-[14px] pl-[32px] cursor-pointer hover:bg-[#404040] transition-colors w-full"
              >
                <span className="text-[#ffffff] text-center font-medium text-[16px] leading-[24px]">
                  Start interview
                </span>
              </button>
            </form>
          </div>

          {/* Right Content Section */}
          <div className="flex flex-col gap-8 items-start justify-start flex-1">
            <div className="flex flex-col gap-4 items-start justify-start">
              <div className="text-[#0e0e11] text-left font-['Inter-Regular',_sans-serif] text-[48px] leading-[58px] font-normal">
                Try a live Interview
              </div>

              <div className="text-[#0e0e11] text-left font-['Inter-Regular',_sans-serif] text-[18px] leading-[28px] font-normal">
                See how AlloTalent transforms hiring by automating
                <br />
                preliminary interviews, so your team can focus on
                <br />
                making the right decisions faster.
              </div>
            </div>

            <div className="flex flex-col gap-4 items-start justify-start">
              <div className="flex flex-row gap-3 items-start justify-start">
                <div className="pt-1">
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M16.6666 5L7.49998 14.1667L3.33331 10" stroke="#0e0e11" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <div className="text-[#0e0e11] text-left font-['Inter-Regular',_sans-serif] text-[18px] leading-[28px] font-normal">
                  Automate scheduling and candidate screening
                </div>
              </div>

              <div className="flex flex-row gap-3 items-start justify-start">
                <div className="pt-1">
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M16.6666 5L7.49998 14.1667L3.33331 10" stroke="#0e0e11" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <div className="text-[#0e0e11] text-left font-['Inter-Regular',_sans-serif] text-[18px] leading-[28px] font-normal">
                  Speed up time-to-hire without sacrificing quality
                </div>
              </div>

              <div className="flex flex-row gap-3 items-start justify-start">
                <div className="pt-1">
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M16.6666 5L7.49998 14.1667L3.33331 10" stroke="#0e0e11" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <div className="text-[#0e0e11] text-left font-['Inter-Regular',_sans-serif] text-[18px] leading-[28px] font-normal">
                  Deliver consistent, human-centered interviews
                </div>
              </div>
            </div>

            <div className="bg-[rgba(255,255,255,0.8)] rounded-2xl p-6 shadow-lg">
              <img
                src="/air-welcome0.png"
                alt="Interview Preview"
                className="w-full h-auto rounded-lg"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
