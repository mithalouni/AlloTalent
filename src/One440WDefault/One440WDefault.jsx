import { useState, useEffect } from "react";
import { Plus, Minus } from "lucide-react";
import { Link } from "react-router-dom";

export const One440WDefault = ({ className, ...props }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState(null);

  const faqData = [
    {
      question: "What is AlloTalent?",
      answer: "AlloTalent is an advanced AI-powered interviewing platform that conducts conversational video interviews with candidates. It uses artificial intelligence to ask relevant questions, evaluate responses, and provide detailed insights to help you make better hiring decisions."
    },
    {
      question: "Why using AlloTalent?",
      answer: "AlloTalent helps you scale your hiring process efficiently by automating initial interviews, reducing time-to-hire by over 50%, and eliminating unconscious bias. It allows your team to focus on the most qualified candidates while ensuring every applicant receives a fair and consistent interview experience."
    },
    {
      question: "What are the benefits of AlloTalent for HR?",
      answer: "AlloTalent offers numerous benefits for HR teams including significant time savings, cost reduction of up to 80% per interview, elimination of scheduling conflicts, 24/7 availability for candidates, consistent and unbiased evaluations, and detailed analytics to improve your hiring process over time."
    },
    {
      question: "What results companies see using AlloTalent?",
      answer: "Companies using AlloTalent typically see a 50%+ reduction in time-to-hire, 10x improvement in team productivity, better quality hires through objective assessments, higher candidate satisfaction due to flexible scheduling, and substantial cost savings in their recruitment operations."
    },
    {
      question: "Is AlloTalent available globally / multilingual?",
      answer: "Yes, AlloTalent is available globally and supports multiple languages to accommodate candidates from different regions. This allows you to expand your talent pool internationally while maintaining a consistent interview experience across all locations and languages."
    },
    {
      question: "Can I customize how AlloTalent works?",
      answer: "Absolutely! AlloTalent is fully customizable based on your specific needs. You can tailor interview questions, evaluation criteria, scoring rubrics, and interview duration to match your company's requirements and the specific role you're hiring for. You can also integrate it with your existing ATS and HR systems."
    },
    {
      question: "How does AlloTalent ensure fairness and reduce\nbias?",
      answer: "AlloTalent uses standardized questions and objective evaluation criteria for all candidates, removing unconscious bias from the initial screening process. The AI focuses solely on qualifications, skills, and responses without being influenced by factors like appearance, accent, or background. All interviews are recorded and can be reviewed for transparency and compliance."
    },
    {
      question: "How can I get a demo of AlloTalent?",
      answer: "Getting a demo is easy! Simply click on any of the 'Book a Demo' buttons throughout this page, and our team will schedule a personalized walkthrough of AlloTalent. You can also try an AI interview yourself to experience the candidate perspective firsthand."
    }
  ];

  const toggleFaq = (index) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);

    // Enable smooth scrolling
    document.documentElement.style.scrollBehavior = "smooth";

    return () => {
      window.removeEventListener("scroll", handleScroll);
      document.documentElement.style.scrollBehavior = "";
    };
  }, []);

  return (
    <div
      className={
        "bg-[#ffffff] flex flex-col gap-0 items-start justify-start min-h-[900px] relative " +
        className
      }
    >
      <div className="flex flex-col gap-2.5 items-start justify-start self-stretch shrink-0 relative">
        <div
          className={`bg-[#ffffff] pt-[20px] pr-[70px] pb-[20px] pl-[70px] flex flex-col gap-0 items-center justify-start w-full fixed left-0 top-0 z-50 transition-shadow duration-300 ${
            isScrolled ? "shadow-[0px_0px_5px_0px_rgba(0,0,0,0.30)]" : ""
          }`}
        >
            <div className="flex flex-row items-center justify-between w-[100%] shrink-0 max-w-[1300px] relative">
              <div className="flex items-center">
                <span className="text-[#0e0e11] text-2xl font-light" style={{ fontFamily: "'Roboto', sans-serif" }}>
                  AlloTalent
                </span>
              </div>

              <div className="flex flex-row gap-8 items-center justify-center">
                <a href="#benefits" className="text-[#0e0e11] text-sm font-medium cursor-pointer hover:text-[#404040] transition-colors">
                  Benefits
                </a>
                <a href="#how-it-works" className="text-[#0e0e11] text-sm font-medium cursor-pointer hover:text-[#404040] transition-colors">
                  How it works
                </a>
                <a href="#features" className="text-[#0e0e11] text-sm font-medium cursor-pointer hover:text-[#404040] transition-colors">
                  Features
                </a>
                <a href="#faqs" className="text-[#0e0e11] text-sm font-medium cursor-pointer hover:text-[#404040] transition-colors">
                  FAQs
                </a>
              </div>

              <div className="flex flex-row gap-4 items-center">
                <Link to="/contact" className="bg-[#0e0e11] rounded-[100px] border-solid border-[#0e0e11] border-2 pt-2.5 pr-6 pb-2.5 pl-6 cursor-pointer hover:bg-[#404040] transition-colors">
                  <span className="text-[#ffffff] text-sm font-medium">Book Demo</span>
                </Link>
              </div>
            </div>
        </div>
        <div className="bg-[#ffffff] flex flex-col gap-2.5 items-center justify-start shrink-0 w-full">
          <div className="pt-px pb-px flex flex-col gap-0 items-start justify-start self-stretch shrink-0 min-h-[1px] relative">
            <div
              className="pb-[60px] flex flex-col gap-0 items-start justify-start self-stretch shrink-0 relative"
              style={{
                background: "url(background0.png) center",
                backgroundSize: "cover",
                backgroundRepeat: "no-repeat",
              }}
            >
              <div className="pt-[150px] flex flex-col gap-0 items-center justify-start self-stretch shrink-0 relative">
                <div className="pr-14 pl-14 flex flex-col gap-6 items-center justify-start self-stretch shrink-0 relative">
                  <div className="pb-5 flex flex-col gap-0 items-start justify-start shrink-0 w-[1136px] relative">
                    <div className="shrink-0 w-[1136px] h-56 relative">
                      <div
                        className="text-[#141417] text-center font-['Inter-Regular',_sans-serif] text-[97.30000305175781px] leading-[112px] font-normal absolute left-[50%] top-[-0.25px] w-[1102.7px] h-28 flex items-center justify-center"
                        style={{ letterSpacing: "-2.5px", translate: "-50%" }}
                      >
                        AI-Powered interviews to{" "}
                      </div>
                      <div
                        className="text-[#141417] text-center font-['Inter-Regular',_sans-serif] text-[100px] leading-[112px] font-normal absolute left-[calc(50%_-_484.41px)] top-[111.75px] w-[599px] h-28 flex items-center justify-center"
                        style={{ letterSpacing: "-2.5px" }}
                      >
                        help you hire{" "}
                      </div>
                      <div className="flex flex-row gap-0 items-start justify-start w-[370px] absolute left-[calc(50%_-_-114.4px)] top-[111.75px]">
                        <div
                          className="text-left font-['Inter-Regular',_sans-serif] text-[98.5999984741211px] leading-[112px] font-normal relative flex items-center justify-start"
                          style={{ letterSpacing: "-2.5px" }}
                        >
                          <span>
                            <span className="faster-span">faster</span>
                            <span className="faster-span2">.</span>
                          </span>{" "}
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="pb-4 flex flex-col gap-0 items-start justify-start shrink-0 relative">
                    <div className="flex flex-col gap-4 items-start justify-start shrink-0 relative">
                      <div className="flex flex-col gap-0 items-center justify-start self-stretch shrink-0 relative">
                        <div
                          className="text-[#141417] text-center font-['Inter-Regular',_sans-serif] text-[29.799999237060547px] leading-9 font-normal relative flex items-center justify-center"
                          style={{ letterSpacing: "-0.39px" }}
                        >
                          Reduce costs, eliminate bias, and identify top talent
                          quickly{" "}
                        </div>
                      </div>
                      <div className="flex flex-col gap-0 items-center justify-start self-stretch shrink-0 relative">
                        <div
                          className="text-[#141417] text-center font-['Inter-Regular',_sans-serif] text-[29.600000381469727px] leading-9 font-normal relative flex items-center justify-center"
                          style={{ letterSpacing: "-0.39px" }}
                        >
                          with an AI interviewer trusted by some of the biggest
                          names globally.{" "}
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-row gap-8 items-center justify-center shrink-0 relative">
                    <Link to="/contact" className="bg-[#141417] rounded-[100px] border-solid border-[#141417] border-2 pt-[11px] pr-5 pb-[11px] pl-5 cursor-pointer hover:bg-[#404040] transition-colors">
                      <span
                        className="text-[#ffffff] text-center font-medium text-[15.899999618530273px] leading-[26px]"
                        style={{ letterSpacing: "-0.08px" }}
                      >
                        Book a demo
                      </span>
                    </Link>
                  </div>
                </div>
                <div className="pt-6 pb-6 flex flex-col gap-0 items-start justify-start shrink-0 w-[951px] h-[558.94px] relative">
                  <div className="bg-[#431616] self-stretch shrink-0 h-[534.94px] relative"></div>
                </div>
              </div>
            </div>
            <div
              className="pt-[60px] pr-14 pb-[60px] pl-14 flex flex-col gap-0 items-center justify-start self-stretch shrink-0 relative"
              style={{
                background: "url(background1.png) center",
                backgroundSize: "cover",
                backgroundRepeat: "no-repeat",
              }}
            >
              <div className="flex flex-row items-center justify-between shrink-0 relative max-w-[1300px] w-full">
                <div className="pb-[17px] flex flex-col gap-[17px] items-start justify-start flex-1 relative">
                  <div className="flex flex-col gap-0 items-start justify-start self-stretch shrink-0 relative">
                    <div
                      className="text-[#141417] text-left font-['Inter-Regular',_sans-serif] text-[48.20000076293945px] leading-[64px] font-normal relative self-stretch flex items-center justify-start"
                      style={{ letterSpacing: "-0.74px" }}
                    >
                      Hiring is hard.
                      <br />
                      AlloTalent AI Interviewer
                      <br />
                      is here to help.{" "}
                    </div>
                  </div>
                  <div className="pr-4 flex flex-col gap-0 items-start justify-start self-stretch shrink-0 relative">
                    <div className="text-[#0e0e11] text-left font-['Inter-Regular',_sans-serif] text-xl leading-7 font-normal relative self-stretch flex items-center justify-start">
                      Whether you’re scaling for high-volume roles, managing
                      <br />
                      overwhelming application volumes, or hiring for
                      specialized
                      <br />
                      positions, AlloTalent can help.{" "}
                    </div>
                  </div>
                  <div className="flex flex-row gap-0 items-center justify-start self-stretch shrink-0 relative">
                    <Link to="/contact" className="bg-[#141417] rounded-[100px] border-solid border-[#141417] border-2 pt-[12.5px] pr-[21.5px] pb-[12.5px] pl-[21.5px] cursor-pointer hover:bg-[#404040] transition-colors">
                      <span
                        className="text-[#ffffff] text-center font-medium text-base leading-[26px]"
                        style={{ letterSpacing: "-0.08px" }}
                      >
                        Book demo
                      </span>
                    </Link>
                  </div>
                </div>
                <div className="pb-[6.5px] flex flex-col gap-0 items-start justify-start flex-1 relative">
                  <img
                    className="shrink-0 w-[664px] h-[420.71px] max-w-[664px] relative overflow-hidden"
                    style={{ objectFit: "cover" }}
                    src="air-welcome0.png"
                  />
                </div>
              </div>
            </div>
            <div id="benefits" className="self-stretch shrink-0 h-[581px] relative">
              <div className="w-full h-[581px] absolute left-0 top-0 right-0 overflow-hidden">
                <img
                  className="w-full h-full absolute left-0 top-0 object-cover"
                  src="_10-x-svg0.svg"
                />
              </div>
              <div className="pt-[60px] pr-14 pb-[60px] pl-14 flex flex-col gap-0 items-center justify-start absolute right-0 left-0 top-0">
                <div className="pb-6 flex flex-col gap-0 items-center justify-start self-stretch shrink-0 relative">
                  <div
                    className="text-[#141417] text-center font-['Inter-Regular',_sans-serif] text-5xl leading-[64px] font-normal relative self-stretch flex items-center justify-center"
                    style={{ letterSpacing: "-0.74px" }}
                  >
                    10x your team’s productivity,
                    <br />
                    reduce time-to-hire by over 50%{" "}
                  </div>
                </div>
                <div className="self-stretch shrink-0 h-[248px] relative">
                  <div className="pr-4 pb-8 pl-4 flex flex-col gap-0 items-center justify-center w-[664px] min-w-[632px] absolute left-[calc(50%_-_664px)] bottom-[124px] top-0">
                    <div className="flex flex-row gap-0 items-start justify-start shrink-0 w-[632px] relative">
                      <div className="bg-[#ffdad2] rounded-xl p-[9px] flex flex-row gap-0 items-center justify-start shrink-0 w-[50px] h-[50px] relative">
                        <div className="flex flex-col gap-0 items-start justify-start shrink-0 w-8 h-8 relative overflow-hidden">
                          <div className="flex flex-col gap-0 items-center justify-center shrink-0 w-8 h-8 relative overflow-hidden">
                            <div className="shrink-0 w-8 h-8 relative overflow-hidden">
                              <img
                                className="h-[auto] absolute left-0 top-0 overflow-visible"
                                src="clip-path-group0.svg"
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="pl-8 flex flex-col gap-0 items-start justify-center self-stretch shrink-0 relative">
                        <div className="flex flex-col gap-0 items-start justify-start shrink-0 min-w-[550px] relative">
                          <div className="flex flex-col gap-0 items-start justify-start self-stretch shrink-0 relative">
                            <div className="text-[#141417] text-left font-['Inter-Medium',_sans-serif] text-[25.899999618530273px] leading-10 font-medium relative flex items-center justify-start">
                              Save time{" "}
                            </div>
                          </div>
                          <div className="flex flex-col gap-0 items-start justify-start self-stretch shrink-0 relative">
                            <div
                              className="text-[#3b3b38] text-left font-['Inter-Regular',_sans-serif] text-[15.800000190734863px] leading-[26px] font-normal relative flex items-center justify-start"
                              style={{ letterSpacing: "-0.08px" }}
                            >
                              AlloTalent&#039;s AI interviewer can interview 20
                              candidates in the time it used
                              <br />
                              to take for just 1.{" "}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="pr-4 pb-8 pl-4 flex flex-col gap-0 items-center justify-center w-[664px] min-w-[632px] absolute left-[calc(50%_-_0px)] bottom-[124px] top-0">
                    <div className="flex flex-row gap-0 items-start justify-start shrink-0 w-[632px] relative">
                      <div className="bg-[#ffdad2] rounded-xl p-[9px] flex flex-row gap-0 items-center justify-start shrink-0 w-[50px] h-[50px] relative">
                        <div className="flex flex-col gap-0 items-start justify-start shrink-0 w-8 h-8 relative overflow-hidden">
                          <div className="flex flex-col gap-0 items-center justify-center shrink-0 w-8 h-8 relative overflow-hidden">
                            <img
                              className="shrink-0 w-8 h-8 relative overflow-visible"
                              src="save-20-money-svg0.svg"
                            />
                          </div>
                        </div>
                      </div>
                      <div className="pl-8 flex flex-col gap-0 items-start justify-center self-stretch shrink-0 relative">
                        <div className="flex flex-col gap-0 items-start justify-start shrink-0 relative">
                          <div className="flex flex-col gap-0 items-start justify-start self-stretch shrink-0 relative">
                            <div className="text-[#141417] text-left font-['Inter-Medium',_sans-serif] text-[25.899999618530273px] leading-10 font-medium relative flex items-center justify-start">
                              Save money{" "}
                            </div>
                          </div>
                          <div className="flex flex-col gap-0 items-start justify-start self-stretch shrink-0 relative">
                            <div
                              className="text-[#3b3b38] text-left font-['Inter-Regular',_sans-serif] text-[15.800000190734863px] leading-[26px] font-normal relative flex items-center justify-start"
                              style={{ letterSpacing: "-0.08px" }}
                            >
                              Save up to 80% on your per interview costs.{" "}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="pr-4 pb-8 pl-4 flex flex-col gap-0 items-center justify-center w-[664px] min-w-[632px] absolute left-[calc(50%_-_664px)] bottom-0 top-[124px]">
                    <div className="flex flex-row gap-0 items-start justify-start shrink-0 w-[632px] relative">
                      <div className="bg-[#ffdad2] rounded-xl p-[9px] flex flex-row gap-0 items-center justify-start shrink-0 w-[50px] h-[50px] relative">
                        <div className="flex flex-col gap-0 items-start justify-start shrink-0 w-8 h-8 relative overflow-hidden">
                          <div className="flex flex-col gap-0 items-center justify-center shrink-0 w-8 h-8 relative overflow-hidden">
                            <div className="shrink-0 w-8 h-8 relative overflow-hidden">
                              <img
                                className="h-[auto] absolute left-0 top-0 overflow-visible"
                                src="clip-path-group1.svg"
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="pl-8 flex flex-col gap-0 items-start justify-center self-stretch shrink-0 relative">
                        <div className="flex flex-col gap-0 items-start justify-start shrink-0 min-w-[550px] relative">
                          <div className="flex flex-col gap-0 items-start justify-start self-stretch shrink-0 relative">
                            <div className="text-[#141417] text-left font-['Inter-Medium',_sans-serif] text-[26px] leading-10 font-medium relative flex items-center justify-start">
                              Drive outcomes{" "}
                            </div>
                          </div>
                          <div className="flex flex-col gap-0 items-start justify-start self-stretch shrink-0 relative">
                            <div
                              className="text-[#3b3b38] text-left font-['Inter-Regular',_sans-serif] text-[15.800000190734863px] leading-[26px] font-normal relative flex items-center justify-start"
                              style={{ letterSpacing: "-0.08px" }}
                            >
                              The recruiting process notoriously drags on
                              forever; AlloTalent can
                              <br />
                              help you get to hires FASTER.{" "}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="pr-4 pb-8 pl-4 flex flex-col gap-0 items-center justify-center w-[664px] min-w-[632px] absolute left-[calc(50%_-_0px)] bottom-0 top-[124px]">
                    <div className="flex flex-row gap-0 items-start justify-start shrink-0 w-[632px] relative">
                      <div className="bg-[#ffdad2] rounded-xl p-[9px] flex flex-row gap-0 items-center justify-start shrink-0 w-[50px] h-[50px] relative">
                        <div className="flex flex-col gap-0 items-start justify-start shrink-0 w-8 h-8 relative overflow-hidden">
                          <div className="flex flex-col gap-0 items-center justify-center shrink-0 w-8 h-8 relative overflow-hidden">
                            <div className="shrink-0 w-8 h-8 relative overflow-hidden">
                              <img
                                className="h-[auto] absolute left-0 top-0 overflow-visible"
                                src="clip-path-group2.svg"
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="pl-8 flex flex-col gap-0 items-start justify-center self-stretch shrink-0 relative">
                        <div className="flex flex-col gap-0 items-start justify-start shrink-0 relative">
                          <div className="flex flex-col gap-0 items-start justify-start self-stretch shrink-0 relative">
                            <div className="text-[#141417] text-left font-['Inter-Medium',_sans-serif] text-[25.700000762939453px] leading-10 font-medium relative flex items-center justify-start">
                              See results{" "}
                            </div>
                          </div>
                          <div className="flex flex-col gap-0 items-start justify-start self-stretch shrink-0 relative">
                            <div
                              className="text-[#3b3b38] text-left font-['Inter-Regular',_sans-serif] text-[15.899999618530273px] leading-[26px] font-normal relative flex items-center justify-start"
                              style={{ letterSpacing: "-0.08px" }}
                            >
                              Eliminate bias and enhance quality hires with our
                              objective AI Interviewer.{" "}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="pr-[5.3px] pb-2.5 flex flex-row gap-0 items-start justify-start shrink-0 relative">
                  <Link to="/contact" className="rounded-[100px] border-solid border-[#141417] border-2 pt-[12.5px] pr-[21.5px] pb-[12.5px] pl-[21.5px] cursor-pointer hover:bg-[#f5f5f5] transition-colors">
                    <span
                      className="text-[#141417] text-center font-medium text-[15.899999618530273px] leading-[26px]"
                      style={{ letterSpacing: "-0.08px" }}
                    >
                      Book a demo
                    </span>
                  </Link>
                </div>
              </div>
            </div>
            <div
              id="how-it-works"
              className="flex flex-col gap-0 items-center justify-start self-stretch shrink-0 relative"
              style={{
                background: "url(background7.png) center",
                backgroundSize: "cover",
                backgroundRepeat: "no-repeat",
              }}
            >
              <div className="pt-[60px] pr-14 pb-[132px] pl-14 flex flex-col gap-0 items-start justify-start shrink-0 relative max-w-[1300px] w-full">
                <div className="flex flex-col gap-2.5 items-start justify-start self-stretch shrink-0 relative">
                  <div className="flex flex-col gap-0 items-start justify-start self-stretch shrink-0 relative">
                    <div
                      className="text-[#ffffff] text-left font-['Inter-Regular',_sans-serif] text-[48.20000076293945px] leading-[64px] font-normal relative self-stretch flex items-center justify-start"
                      style={{ letterSpacing: "-0.74px" }}
                    >
                      How does AlloTalent work?{" "}
                    </div>
                  </div>
                </div>
                <div className="pt-[60px] flex flex-col gap-[72px] items-start justify-start self-stretch shrink-0 relative">
                  <div className="flex flex-row items-center justify-between self-stretch shrink-0 relative">
                    <div className="flex-1 h-[295.27px] relative">
                      <div className="flex flex-col gap-0 items-start justify-start absolute right-[-0.2px] left-0 top-0">
                        <div className="text-[#ffffff] text-left font-['Inter-Medium',_sans-serif] text-[25.799999237060547px] leading-10 font-medium relative flex items-center justify-start">
                          01.{" "}
                        </div>
                      </div>
                      <div className="flex flex-col gap-0 items-start justify-start absolute right-[-0.2px] left-0 top-[57px]">
                        <div className="text-[#ffffff] text-left font-['Inter-Regular',_sans-serif] text-[35.70000076293945px] leading-[48px] font-normal relative flex items-center justify-start">
                          The AI Interviewer generates
                          <br />
                          interview questions and criteria
                          <br />
                          based on the job description,
                          <br />
                          fully customizable by role.{" "}
                        </div>
                      </div>
                    </div>
                    <div className="pb-[6.5px] flex flex-col gap-0 items-start justify-start flex-1 relative">
                      <img
                        className="shrink-0 w-[531.2px] h-[424.63px] max-w-[531.2px] relative overflow-hidden"
                        style={{ objectFit: "cover" }}
                        src="_01-how-does-it-work0.png"
                      />
                    </div>
                  </div>
                  <div className="flex flex-row items-center justify-between self-stretch shrink-0 relative">
                    <div className="flex-1 h-[295.27px] relative">
                      <div className="flex flex-col gap-0 items-start justify-start absolute right-[-0.2px] left-0 top-0">
                        <div className="text-[#ffffff] text-left font-['Inter-Medium',_sans-serif] text-[25.5px] leading-10 font-medium relative flex items-center justify-start">
                          02.{" "}
                        </div>
                      </div>
                      <div className="flex flex-col gap-0 items-start justify-start absolute right-[-0.2px] left-0 top-[57px]">
                        <div className="text-[#ffffff] text-left font-['Inter-Regular',_sans-serif] text-[35.400001525878906px] leading-[48px] font-normal relative flex items-center justify-start">
                          Unique interview links are then
                          <br />
                          created for you to send
                          <br />
                          interview invites to as many
                          <br />
                          candidates as you want.{" "}
                        </div>
                      </div>
                    </div>
                    <div className="pb-[6.5px] flex flex-col gap-0 items-start justify-start flex-1 relative">
                      <img
                        className="shrink-0 w-[531.2px] h-[423.98px] max-w-[531.2px] relative overflow-hidden"
                        style={{ objectFit: "cover" }}
                        src="_02-how-does-it-work0.png"
                      />
                    </div>
                  </div>
                  <div className="flex flex-row items-center justify-between self-stretch shrink-0 relative">
                    <div className="flex-1 h-[247.27px] relative">
                      <div className="flex flex-col gap-0 items-start justify-start absolute right-[-0.2px] left-0 top-0">
                        <div className="text-[#ffffff] text-left font-['Inter-Medium',_sans-serif] text-[26px] leading-10 font-medium relative flex items-center justify-start">
                          03.{" "}
                        </div>
                      </div>
                      <div className="flex flex-col gap-0 items-start justify-start absolute right-[-0.2px] left-0 top-[57px]">
                        <div className="text-[#ffffff] text-left font-['Inter-Regular',_sans-serif] text-[35.70000076293945px] leading-[48px] font-normal relative flex items-center justify-start">
                          Candidates complete a fully
                          <br />
                          conversational video interview
                          <br />
                          with the AI interviewer{" "}
                        </div>
                      </div>
                    </div>
                    <div className="pb-[6.5px] flex flex-col gap-0 items-start justify-start flex-1 relative">
                      <img
                        className="shrink-0 w-[531.2px] h-[423.98px] max-w-[531.2px] relative overflow-hidden"
                        style={{ objectFit: "cover" }}
                        src="_03-how-does-it-work0.png"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div id="features" className="self-stretch shrink-0 h-[1371px] relative">
              <div className="p-0 flex flex-col gap-0 items-center justify-center w-full h-[1485px] absolute left-0 top-0 overflow-hidden">
                <div className="shrink-0 w-[1823.02px] h-[1485px] relative overflow-hidden">
                  <img
                    className="h-[auto] absolute left-0 top-0 overflow-visible"
                    src="clip-path-group3.svg"
                  />
                </div>
              </div>
              <div className="flex flex-col gap-0 items-center justify-center absolute right-0 left-0 top-0">
                <div className="pt-[60px] pr-14 pb-6 pl-14 flex flex-col gap-0 items-center justify-start w-full shrink-0 relative">
                  <div className="flex flex-col gap-0 items-center justify-start shrink-0 w-[1002px] relative">
                    <div className="pb-6 flex flex-col gap-0 items-start justify-start shrink-0 relative">
                      <div className="pr-[60.54px] pl-[60.53px] flex flex-col gap-0 items-center justify-start shrink-0 relative">
                        <div
                          className="text-[#141417] text-center font-['Inter-Regular',_sans-serif] text-[48.79999923706055px] leading-[64px] font-normal relative flex items-center justify-center"
                          style={{ letterSpacing: "-0.74px" }}
                        >
                          AI hiring tailored to the unique needs of
                          <br />
                          every industry{" "}
                        </div>
                      </div>
                    </div>
                    <div className="pr-[46.43px] pl-[46.42px] flex flex-col gap-0 items-center justify-start shrink-0 relative">
                      <div className="text-[#141417] text-center font-['Inter-Regular',_sans-serif] text-[25.899999618530273px] leading-10 font-normal relative flex items-center justify-center">
                        Whether you’re hiring at scale, filling technical roles,
                        or managing seasonal
                        <br />
                        demand, AI-powered interviews drive better outcomes.{" "}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="h-[935.54px] absolute right-[92px] left-[92.00244140625px] top-[366.57px]">
                <div className="bg-[rgba(255,255,255,0.55)] rounded-[13.96px] border-solid border-[#ffffff] border-[3px] pt-[27.91px] pr-[27.91px] pb-[0.01px] pl-[27.91px] flex flex-col items-start justify-between w-[55%] absolute right-[45%] left-[0%] bottom-[478.29px] top-[-0.00009011162910610437px]">
                  <div className="flex flex-col gap-[6.84px] items-start justify-start shrink-0 relative">
                    <div
                      className="text-[#222222] text-left font-['InstrumentSans-Regular',_sans-serif] text-[20.933334350585938px] leading-[29.31px] font-normal relative flex items-center justify-start"
                      style={{ letterSpacing: "-0.65px" }}
                    >
                      Human-like AI interviews{" "}
                    </div>
                    <div
                      className="text-[#222222] text-left font-['Inter-Light',_sans-serif] text-[13.95555591583252px] leading-[20.93px] font-light relative flex items-center justify-start"
                      style={{ letterSpacing: "-0.28px" }}
                    >
                      Fabric’s interviews are real-time, conversational, and
                      empathetic.{" "}
                    </div>
                  </div>
                  <div className="pb-[27.91px] flex flex-col gap-0 items-start justify-start shrink-0 relative">
                    <img
                      className="shrink-0 w-[558.21px] h-[330.25px] max-w-[558.22px] relative overflow-hidden"
                      style={{ objectFit: "cover" }}
                      src="_68-df-68750257-b-69961-a-78934-features-card-img-1-avif0.png"
                    />
                  </div>
                </div>
                <div className="bg-[rgba(255,255,255,0.55)] rounded-[13.96px] border-solid border-[#ffffff] border-[3px] pt-[27.91px] pr-[27.91px] pb-[0.01px] pl-[27.91px] flex flex-col items-start justify-between w-[42%] absolute right-[0%] left-[58%] bottom-[478.29px] top-[-0.000060356986068654805px]">
                  <div className="flex flex-col gap-[6.84px] items-start justify-start shrink-0 relative">
                    <div
                      className="text-[#222222] text-left font-['InstrumentSans-Regular',_sans-serif] text-[20.933334350585938px] leading-[29.31px] font-normal relative flex items-center justify-start"
                      style={{ letterSpacing: "-0.65px" }}
                    >
                      Available when candidates are{" "}
                    </div>
                    <div className="pr-[18.22px] flex flex-col gap-0 items-start justify-start shrink-0 relative">
                      <div
                        className="text-[#222222] text-left font-['Inter-Light',_sans-serif] text-[13.95555591583252px] leading-[20.93px] font-light relative flex items-center justify-start"
                        style={{ letterSpacing: "-0.28px" }}
                      >
                        With Fabric candidates can take interviews after
                        business hours
                        <br />
                        and on weekends.{" "}
                      </div>
                    </div>
                  </div>
                  <img
                    className="shrink-0 w-[413.08px] h-[332.28px] max-w-[413.08px] relative overflow-hidden"
                    style={{ objectFit: "cover" }}
                    src="_68-df-6940-b-1-cc-6-ffc-1-d-6-b-03-ba-features-card-img-2-avif0.png"
                  />
                </div>
                <div className="bg-[rgba(255,255,255,0.55)] rounded-[13.96px] border-solid border-[#ffffff] border-[3px] pt-[27.91px] pr-[27.91px] pl-[27.91px] flex flex-col items-start justify-between w-[42%] absolute right-[58%] left-[0%] bottom-[0.01px] top-[478.16937255859375px]">
                  <div className="flex flex-col gap-[6.85px] items-start justify-start shrink-0 relative">
                    <div
                      className="text-[#222222] text-left font-['InstrumentSans-Regular',_sans-serif] text-[20.933334350585938px] leading-[29.31px] font-normal relative flex items-center justify-start"
                      style={{ letterSpacing: "-0.65px" }}
                    >
                      Easy-to-use for all recruiters{" "}
                    </div>
                    <div className="pr-[25.51px] flex flex-col gap-0 items-start justify-start shrink-0 relative">
                      <div
                        className="text-[#222222] text-left font-['Inter-Light',_sans-serif] text-[13.95555591583252px] leading-[20.93px] font-light relative flex items-center justify-start"
                        style={{ letterSpacing: "-0.28px" }}
                      >
                        Recruiters can tell their requirements in plain english
                        instead of
                        <br />
                        worrying about the right keywords{" "}
                      </div>
                    </div>
                  </div>
                  <img
                    className="shrink-0 w-[413.08px] h-[304.97px] max-w-[413.08px] relative overflow-hidden"
                    style={{ objectFit: "cover" }}
                    src="_68-df-6-a-1883-e-680-aac-3-bc-7257-features-card-img-3-png0.png"
                  />
                </div>
                <div className="bg-[rgba(255,255,255,0.55)] rounded-[13.96px] border-solid border-[#ffffff] border-[3px] pt-[27.91px] pr-[27.91px] pl-[27.91px] flex flex-col items-start justify-between w-[55%] absolute right-[0%] left-[45%] bottom-[0.01px] top-[478.16937255859375px]">
                  <div className="flex flex-col gap-[6.85px] items-start justify-start shrink-0 relative">
                    <div
                      className="text-[#222222] text-left font-['InstrumentSans-Regular',_sans-serif] text-[20.933334350585938px] leading-[29.31px] font-normal relative flex items-center justify-start"
                      style={{ letterSpacing: "-0.65px" }}
                    >
                      Strong anti-cheating measures{" "}
                    </div>
                    <div
                      className="text-[#222222] text-left font-['Inter-Light',_sans-serif] text-[13.95555591583252px] leading-[20.93px] font-light relative flex items-center justify-start"
                      style={{ letterSpacing: "-0.28px" }}
                    >
                      Fabric has built in anti-cheating protection so no one can
                      game your hiring process.{" "}
                    </div>
                  </div>
                  <img
                    className="shrink-0 w-[558.21px] h-[358.28px] max-w-[558.22px] relative overflow-hidden"
                    style={{ objectFit: "cover" }}
                    src="_68-df-6-a-1-ece-2242468-fc-8-c-13-c-features-card-img-4-avif0.png"
                  />
                </div>
              </div>
            </div>
            <div id="faqs" className="bg-[#ffdad2] pt-20 pr-[70px] pb-20 pl-[70px] flex flex-col gap-0 items-center justify-start self-stretch shrink-0 relative">
              <div className="flex flex-row gap-0 items-center justify-center shrink-0 min-h-[630px] relative max-w-[1300px] w-full">
                <div className="bg-[rgba(255,255,255,0.55)] rounded-3xl border-solid border-[#ffffff] border-2 pt-[68px] pr-[82px] pb-[68px] pl-[82px] flex flex-row gap-[100px] items-start justify-start shrink-0 relative">
                  <div className="flex flex-col gap-5 items-start justify-start flex-1 relative">
                    <div className="flex flex-col gap-0 items-start justify-start self-stretch shrink-0 relative">
                      <div
                        className="text-[#0e0e11] text-left font-['Inter-Medium',_sans-serif] text-[53.79999923706055px] leading-[64.8px] font-medium relative self-stretch flex items-center justify-start"
                        style={{ letterSpacing: "-0.81px" }}
                      >
                        Frequently
                        <br />
                        Asked
                        <br />
                        Questions{" "}
                      </div>
                    </div>
                    <div className="pb-5 flex flex-col gap-0 items-start justify-start self-stretch shrink-0 relative">
                      <div className="text-[#0e0e11] text-left font-['Inter-Regular',_sans-serif] text-[19.799999237060547px] leading-8 font-normal relative self-stretch flex items-center justify-start">
                        Dig deeper into the benefits, and
                        <br />
                        characteristics of AlloTalent, the AI-
                        <br />
                        powered recruitment app trusted by the
                        <br />
                        world’s leading companies. {" "}
                      </div>
                    </div>
                    <Link to="/contact" className="bg-[#000000] rounded-[100px] border-solid border-[#0e0e11] border-2 pt-3 pr-6 pb-3 pl-6 cursor-pointer hover:bg-[#404040] transition-colors">
                      <span className="text-[#ffffff] text-center font-medium text-[17.700000762939453px] leading-[19.8px]">
                        Request a Demo
                      </span>
                    </Link>
                  </div>
                  <div className="bg-[rgba(0,0,0,0.03)] rounded-[15px] flex flex-row gap-0 items-start justify-center shrink-0 relative w-[600px]">
                    <div className="rounded-xl flex flex-col gap-0 items-start justify-start w-full relative overflow-hidden">
                      {faqData.map((faq, index) => (
                        <div key={index} className="flex flex-col gap-0 items-start justify-start w-full relative">
                          <div
                            className="pt-3.5 pr-4 pb-3.5 pl-4 flex flex-row items-center justify-between w-full relative cursor-pointer hover:bg-[rgba(0,0,0,0.02)] transition-colors"
                            onClick={() => toggleFaq(index)}
                          >
                            <div className="pr-10 flex flex-col gap-0 items-start justify-start flex-1 min-w-0 relative">
                              <div className="flex flex-col gap-0 items-start justify-start w-full relative">
                                <div className="text-[#141417] text-left font-['Inter-Regular',_sans-serif] text-[25.5px] leading-10 font-normal relative w-full flex items-center justify-start">
                                  {faq.question}{" "}
                                </div>
                              </div>
                            </div>
                            <div className="flex flex-row gap-0 items-center justify-center shrink-0 w-10 h-10 relative">
                              {openFaqIndex === index ? (
                                <Minus className="w-6 h-6 text-[#141417]" />
                              ) : (
                                <Plus className="w-6 h-6 text-[#141417]" />
                              )}
                            </div>
                          </div>
                          {openFaqIndex === index && (
                            <div className="pt-0 pr-4 pb-3.5 pl-4 flex flex-col gap-0 items-start justify-start w-full relative">
                              <div className="text-[#3b3b38] text-left font-['Inter-Regular',_sans-serif] text-base leading-6 font-normal relative w-full flex items-center justify-start">
                                {faq.answer}
                              </div>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
