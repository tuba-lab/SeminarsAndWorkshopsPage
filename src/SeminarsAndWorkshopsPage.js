import React, { useState, useEffect } from "react";

// The Header component, self-contained within this file.
const Header = () => {
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownItems = [
    { label: "Thrust Area", key: "thrust-area", href: "#" },
    {
      label: "On Going Research Projects",
      key: "ongoing-research-projects",
      href: "#",
    },
    {
      label: "Completed Research Projects",
      key: "completed-research-projects",
      href: "#",
    },
    { label: "Joint Project", key: "joint-project", href: "#" },
    {
      label: "Important Laboratories",
      key: "important-laboratories",
      href: "/laboratories",
    },
    {
      label: "Departmental Committees",
      key: "departmental-committees",
      href: "#",
    },
    {
      label: "Alumni Relations",
      key: "alumni-relations",
      href: "/alumni-relations",
    },
  ];

  // Hook to handle closing the dropdown when a user clicks outside of it
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (
        !e.target.closest(".dropdown-toggle") &&
        !e.target.closest(".dropdown-menu")
      ) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <>
      <style>{`
        /* --- HEADER STYLES --- */
        .amu-header-horizontal {
          display: flex;
          justify-content: space-between;
          align-items: center;
          background: #ffffff;
          border-radius: 12px;
          border: 1px solid #e0e0e0;
          padding: 12px 20px;
          box-shadow: 0 2px 6px rgba(0, 0, 0, 0.05);
          flex-wrap: wrap; /* Allows items to wrap on smaller screens */
        }

        .amu-left {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .amu-left img {
          height: 45px;
          flex-shrink: 0; /* Prevents the logo from shrinking */
        }

        .amu-title {
          font-weight: bold;
          font-size: 1.2em;
          color: #004d40;
          white-space: nowrap; /* Prevents the title from wrapping prematurely */
        }

        .amu-nav {
          display: flex;
          gap: 16px;
          align-items: center;
          flex-wrap: wrap;
        }

        .amu-nav-link, .dropdown-toggle {
          text-decoration: none;
          color: #004d40;
          font-weight: 600;
          font-size: 0.95em;
          cursor: pointer;
          transition: color 0.2s ease-in-out;
          padding: 8px 0; /* Add padding for better touch targets */
        }

        .amu-nav-link:hover, .dropdown-toggle:hover {
          color: #00796b;
        }

        .dropdown-wrapper {
          position: relative;
        }

        .dropdown-menu {
          position: absolute;
          background: white;
          border: 1px solid #ccc;
          border-radius: 8px;
          box-shadow: 0 4px 10px rgba(0,0,0,0.1);
          padding: 10px;
          top: 100%;
          right: 0;
          z-index: 999;
          min-width: 250px;
          display: flex;
          flex-direction: column;
          gap: 5px;
        }

        .dropdown-menu-item {
          display: block;
          padding: 8px;
          color: #004d40;
          text-decoration: none;
          font-size: 14px;
          transition: background-color 0.2s ease-in-out;
        }

        .dropdown-menu-item:hover {
          background: #e0f2f1;
          border-radius: 4px;
        }

        /* Responsive adjustments for the header on tablets and mobile devices */
        @media (max-width: 768px) {
          .amu-header-horizontal {
            flex-direction: column;
            align-items: center;
            padding: 15px;
          }
          .amu-left {
            margin-bottom: 15px;
            flex-direction: column;
            text-align: center;
          }
          .amu-nav {
            flex-direction: column;
            align-items: stretch;
            gap: 10px;
            width: 100%;
          }
          .amu-nav-link, .dropdown-toggle {
            width: 100%;
            text-align: center;
            padding: 12px 0; /* Larger touch targets */
            border-bottom: 1px solid #eee; /* Visual separation for menu items */
          }
          .amu-nav-link:last-child {
            border-bottom: none;
          }
          .dropdown-wrapper {
            width: 100%;
          }
          .dropdown-menu {
            position: static; /* Stack dropdown items vertically */
            width: 100%;
            box-shadow: none;
            border: none;
            padding: 0;
            margin-top: 5px;
            background: #f8f8f8;
          }
          .dropdown-menu-item {
            padding-left: 15px;
            text-align: center;
          }
        }

        /* Further adjustments for very small mobile devices */
        @media (max-width: 480px) {
          .amu-title {
            font-size: 1em;
            text-align: center;
          }
          .amu-left img {
            height: 35px;
          }
        }
      `}</style>
      <header className="amu-header-horizontal">
        <div className="amu-left">
          <img
            src="https://amubuddy.com/wp-content/uploads/2023/06/amu-logo.jpg"
            alt="AMU Logo"
            className="amu-logo"
          />
          <span className="amu-title">Aligarh Muslim University</span>
        </div>
        <nav className="amu-nav">
          <a href="/" className="amu-nav-link">
            Home
          </a>
          <a href="/about" className="amu-nav-link">
            About
          </a>
          <a href="/programs" className="amu-nav-link">
            Programs
          </a>
          <a href="/faculty" className="amu-nav-link">
            Faculty
          </a>
          <a href="/contact" className="amu-nav-link">
            Contact
          </a>
          <div className="dropdown-wrapper">
            <span
              className="dropdown-toggle"
              onClick={() => setShowDropdown(!showDropdown)}
            >
              Links ▼
            </span>
            {showDropdown && (
              <div className="dropdown-menu">
                {dropdownItems.map((item) => (
                  <a
                    href={item.href}
                    key={item.key}
                    className="dropdown-menu-item"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            )}
          </div>
        </nav>
      </header>
      <div className="amu-underline"></div>
    </>
  );
};

// The Footer component, self-contained within this file.
const Footer = () => {
  return (
    <>
      <style>{`
        /* --- FOOTER STYLES --- */
        .amu-footer {
          background-color: #ffffff;
          color: #004d40;
          padding: 20px 0;
          margin-top: auto;
          border-top-left-radius: 12px;
          border-top-right-radius: 12px;
          border-top: 1px solid #e0e0e0;
          box-shadow: 0 2px 6px rgba(0, 0, 0, 0.05);
        }

        .footer-container {
          max-width: 1100px;
          margin: 0 auto;
          padding: 0 20px;
          display: flex;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 20px;
          align-items: center; /* Vertically center items */
        }

        .footer-left {
          display: flex;
          align-items: center;
          gap: 15px;
        }

        .footer-logo {
          height: 50px;
        }

        .footer-text {
          font-size: 0.9em;
          line-height: 1.6;
          color: #004d40;
        }

        .footer-right {
          text-align: right;
          font-size: 0.85em;
          color: #004d40;
        }

        /* Responsive adjustments for the footer on tablets and mobile devices */
        @media (max-width: 768px) {
          .amu-footer {
            padding: 15px 0;
          }
          .footer-container {
            flex-direction: column;
            align-items: center;
            text-align: center;
            padding: 0 15px;
          }
          .footer-left {
            flex-direction: column;
            gap: 10px;
            margin-bottom: 10px;
          }
          .footer-logo {
            margin-bottom: 5px;
          }
        }
      `}</style>
      <footer className="amu-footer">
        <div className="footer-container">
          <div className="footer-left">
            <p className="footer-text">
              &copy; {new Date().getFullYear()} Aligarh Muslim University. All
              Rights Reserved.
            </p>
          </div>
          <div className="footer-right">
            <p>Designed and Developed by Department of Computer Science</p>
            <p>Contact: info@amu.ac.in</p>
          </div>
        </div>
      </footer>
    </>
  );
};

const Layout = ({ children }) => {
  return (
    <>
      <style>{`
        /* Global Styles (apply to the entire page body) */
        body {
          margin: 0;
          font-family: 'Segoe UI', sans-serif;
          background: #f7f8f6;
          min-height: 100vh;
          display: flex;
          flex-direction: column;
        }

        /* Main content area styling */
        .main-content-wrapper {
          flex-grow: 1;
          max-width: 1100px;
          margin: 20px auto;
          padding: 0 20px;
          width: 100%;
        }
        
        .amu-underline {
          height: 4px;
          background: #004d40;
          width: 100%;
          border-bottom-left-radius: 4px;
          border-bottom-right-radius: 4px;
          margin-bottom: 20px;
        }

        /* Responsive adjustment for main content */
        @media (max-width: 768px) {
            .main-content-wrapper {
                margin: 15px auto;
                padding: 0 15px;
            }
        }
      `}</style>
      <Header />
      <main className="main-content-wrapper">{children}</main>
      <Footer />
    </>
  );
};

// New component for the Seminars, Conferences & Workshops section
const SeminarsAndWorkshopsPage = () => {
  // New event data parsed from the user's provided list
  // The 'link' property is a placeholder since specific URLs were not provided.
  const events = [
    {
      id: 1,
      title: "Prize Distribution Ceremony",
      description:
        "Winners of various events felicitated organized by the Computer Science Society, Department of Computer Science, AMU on 18th May 2024.",
      date: "02/07/2024",
      link: "#prize-distribution-ceremony",
    },
    {
      id: 2,
      title: "AMUHACKS 3.0 (Hackathon)",
      description:
        "24-Hour Coding Event: AMUHACKS 3.0 (Hackathon) organized by Computer Science Society of the Department of Computer Science, AMU from 27th-28th April 2024.",
      date: "02/07/2024",
      link: "#amuhacks-3",
    },
    {
      id: 3,
      title:
        "One-day workshop on the topic 'Career Opportunities in Cyber Security'",
      description:
        "One-day workshop on the topic 'Career Opportunities in Cyber Security' organized by the Department of Computer Science, AMU on 29th Feb 2024.",
      date: "02/07/2024",
      link: "#cyber-security-workshop-2024",
    },
    {
      id: 4,
      title: "A Seminar on the topic 'UI/UX Innovation & E-Commerce'",
      description:
        "A Seminar on the topic 'UI/UX Innovation & E-Commerce organized by the Department of Computer Science, AMU on 30th Jan 2024.",
      date: "02/07/2024",
      link: "#ui-ux-seminar",
    },
    {
      id: 5,
      title: "Fit India Week Observed 2023",
      description:
        "Fit India Week Observed 2023 organized by the Department of Computer Science, AMU on 31st January 2024.",
      date: "02/07/2024",
      link: "#fit-india-week",
    },
    {
      id: 6,
      title:
        "Lecture cum Interaction Session on Development of MOOCs for SWAYAM",
      description:
        "Lecture cum Interaction Session on Development of MOOCs for SWAYAM organized by AMU, Coordinated by Prof. Aasim Zafar, SWAYAM Coordinator on 19th Dec 2023 at JNMC Auditorium.",
      date: "02/07/2024",
      link: "#swayam-moocs",
    },
    {
      id: 7,
      title: "4 days Workshop on 'Introduction to Research Practices'",
      description:
        "4 days workshop on 'Introduction to research Practices' organized by the Department of Computer Science, AMU from 18-21 Nov 2023.",
      date: "25/11/2023",
      link: "#research-practices-workshop",
    },
    {
      id: 8,
      title: "7 days Workshop on 'Cyber Security: Pentesting Methodology'",
      description:
        "7 days workshop on 'Cyber Security: Pentesting Methodology' organized by the Department of Computer Science, AMU from 04-10 Nov, 2023.",
      date: "15/11/2023",
      link: "#pentesting-workshop",
    },
    {
      id: 9,
      title: "5 days workshop on CS360: Bits to Bots",
      description:
        "5 days workshop on 'CS360: Bits to Bots' organized by the Department of Computer Science, AMU from 9-14 Oct, 2023.",
      date: "18/11/2023",
      link: "#cs360-workshop",
    },
    {
      id: 10,
      title: "4 Weeks Hands-on Training Programme",
      description:
        "4 Weeks Hands-on Training Programme on Web Based Technologies organized by the Department of Computer Science, AMU from 6th Dec-2021 to 8th Jan-2022.",
      date: "11/06/2022",
      link: "#web-technologies-training",
    },
    {
      id: 11,
      title: "Webtalk on 'Technology Trends & Industry Expectations'",
      description:
        "Webtalk on 'Technology Trends & Industry Expectation' organized by the Department of Computer Science, AMU, Aligarh on 2nd April 2022.",
      date: "11/06/2022",
      link: "#technology-webtalk-2022",
    },
    {
      id: 12,
      title: "7 Days workshop on 'Cyber Security Essentials'",
      description:
        "7-Days workshop on 'Cyber Security Essentials' organized by the Department of Computer Science, AMU during 17-23 May 2022.",
      date: "11/06/2022",
      link: "#cyber-security-essentials",
    },
    {
      id: 13,
      title: "Workshop on Employability Enhancement",
      description:
        "Workshop on Employability Enhancement organized by the Computer Science Society (CSS), Department of Computer Science, AMU in collaboration with TPO General, on 5th July, 2022.",
      date: "07/07/2022",
      link: "#employability-enhancement",
    },
    {
      id: 14,
      title: "Online Induction Programme",
      description:
        "Online Induction Programme for newly admitted Ph.D. Students (Session 2020-2021) organized by the Department of Computer Science, AMU on 30th June 2022.",
      date: "05/07/2022",
      link: "#phd-induction",
    },
    {
      id: 15,
      title: "Vigilance Awareness Week for Sensitization Programme",
      description:
        "Vigilance Awareness Week for Sensitization Programme Topic: Corruption Free India organized by CSS, Department of Computer Science on 05.11.2022.",
      date: "15/11/2023",
      link: "#vigilance-week-2022",
    },
    {
      id: 16,
      title: "Induction Programme for newly admitted PG Students (2022-23)",
      description:
        "Induction programme for newly admitted PG Students (Session 2022-2023) of the Department of Computer Science, AMU, Aligarh from 21-24 Nov, 2022.",
      date: "15/11/2023",
      link: "#pg-induction-2022",
    },
    {
      id: 17,
      title: "Alumni Meet for MCA Batch 2022",
      description:
        "Alumni Meet for MCA Batch-2022 'Riwayat-2022' organized by the Department of Computer Science on 03.12.2022.",
      date: "15/11/2023",
      link: "#alumni-meet-2022",
    },
    {
      id: 18,
      title:
        "Online Workshop on Embedded, IoT, Design, Simulation and RapidPrototyping",
      description:
        "Online Workshop on Embedded, IoT, Design, Simulation and RapidPrototyping organized by the Department of Computer Science, AMU on 07.12.2022.",
      date: "15/11/2023",
      link: "#iot-workshop",
    },
    {
      id: 19,
      title:
        "Induction programme for newly admitted UG Students (Session 2022-2023)",
      description:
        "Induction programme for newly admitted UG Students (Session 2022-2023) of the Department of Computer Science, AMU, Aligarh from 12-14 Dec, 2022.",
      date: "15/11/2023",
      link: "#ug-induction-2022",
    },
    {
      id: 20,
      title: "Interaction Session for 'Higher Education at Abroad'",
      description:
        "Interaction Session for 'Higher Education at Abroad' organized by Department of Computer Science, AMU on 11.01.2023.",
      date: "15/11/2023",
      link: "#higher-education-abroad",
    },
    {
      id: 21,
      title:
        "Ist International Conference on Emerging Computational Intelligence (ICECI-2023)",
      description:
        "Ist International Conference on Emerging Computational Intelligence (ICECI-2023) organized by the Department of Computer Science, AMU from 11-12 February, 2023.",
      date: "15/11/2023",
      link: "#iceci-2023",
    },
    {
      id: 22,
      title: "Hackathon AMUHACKS 2.0 by GDSC Club",
      description:
        "Hackathon AMUHACKS 2.0 by GDSC Club, organized by the CSS of the Department of Computer Science, AMU from 18-19 March, 2023.",
      date: "15/11/2023",
      link: "#amuhacks-2",
    },
    {
      id: 23,
      title: "3 days workshop on “Financial Literacy for Youth”",
      description:
        "3 days workshop on “Financial Literacy for Youth”, in collaboration with the National Institute of Securities Market (NISM), organized by the CSS of the Department of Computer Science, AMU from 1-3 May, 2023.",
      date: "15/11/2023",
      link: "#financial-literacy-workshop",
    },
    {
      id: 24,
      title:
        "Workshop on Digital Forensics: Tools Demonstration and Career Opportunities",
      description:
        "Workshop on Digital Forensics: Tools Demonstration and Career Opportunities organized by the Department of Computer Science, AMU.",
      date: "15/11/2023",
      link: "#digital-forensics-workshop",
    },
    {
      id: 25,
      title:
        "Induction Programme for newly admitted PG Students (Session 2023-2024)",
      description:
        "Induction Programme for newly admitted PG Students (Session 2023-2024) of the Department of Computer Science, AMU, Aligarh from 8-10 Sep, 2023.",
      date: "15/11/2023",
      link: "#pg-induction-2023",
    },
    {
      id: 26,
      title:
        "Induction Programme for newly admitted UG Students (Session 2023-2024)",
      description:
        "Induction Programme for newly admitted UG Students (Session 2023-2024) of the Department of Computer Science, AMU, Aligarh from 11-13 Sep, 2023.",
      date: "15/11/2023",
      link: "#ug-induction-2023",
    },
    {
      id: 27,
      title: "Anti-Ragging Week",
      description:
        "Anti-Ragging Week organized by the Department of Computer Science, AMU, Aligarh from 12-18 Sep, 2023.",
      date: "15/11/2023",
      link: "#anti-ragging-week",
    },
    {
      id: 28,
      title: "Pledge-Taking Ceremony of Vigilance Awareness Week",
      description:
        "Pledge-Taking Ceremony of Vigilance Awareness Week with the theme of 'Say no to corruption: commit to the Nation' organized by the Department of Computer Science on 03.11.2023.",
      date: "15/11/2023",
      link: "#vigilance-week-pledge",
    },
    {
      id: 29,
      title: "5-days Online Workshop on 'Cyber Security & Digital Forensics'",
      description:
        "5-days Online Workshop on 'Cyber Security & Digital Forensics organized by the Department of Computer Science, AMU during 26-30 August, 2021.",
      date: "02/09/2021",
      link: "#cyber-security-forensics-workshop-2021",
    },
    {
      id: 30,
      title: "Webinar on 'Entrepreneurship in IT Sector'",
      description:
        "Webinar on Entrepreneurship in IT Sector organized by the Department of Computer Science held on 07-08-2021.",
      date: "21/08/2021",
      link: "#entrepreneurship-webinar",
    },
    {
      id: 31,
      title: "5-days Faculty Development Programme (FDP) on 'Data Sciences'",
      description:
        "Online Inaugural Ceremony of a 5-day Faculty Development Programme (FDP) on 'Data Sciences' in collaboration with the AICTE Training and Learning (ATAL) Academy, New Delhi on 26th October, 2020.",
      date: "12/07/2021",
      link: "#data-sciences-fdp",
    },
    {
      id: 32,
      title:
        "Faculty Development Programme (FDP)-'Saksham: Free Technology Workshop'",
      description:
        "Faculty Development Programme (FDP)-'Saksham: Free Technology Workshop' organized by the Department of Computer Science, AMU held on 27-28 Dec, 2017.",
      date: "14/10/2021",
      link: "#saksham-fdp",
    },
    {
      id: 33,
      title: "WEB TALK ON CAREER PATH IN IT INDUSTRY",
      description:
        "Web talk on 'Career paths in IT industry: Present and future', organized by the Computer Science Society (CSS), Department of Computer Science, AMU.",
      date: "22/01/2022",
      link: "#career-paths-webtalk",
    },
    {
      id: 34,
      title: "Workshop on 'Art of Successful Project Management'",
      description:
        "3-days online workshop on 'Art of Successful Project Management' by the Department of Computer Science during 9-11 July, 2021.",
      date: "21/08/2021",
      link: "#project-management-workshop",
    },
    {
      id: 35,
      title: "WORKSHOP ON MACHINE LEARNING USING PYTHON",
      description:
        "One-day workshop on Machine Learning using Python in association with DUCAT was held on 11-09-2019.",
      date: "22/12/2020",
      link: "#ml-python-workshop",
    },
    {
      id: 36,
      title: "WEBINAR ON TECHNOLOGY TRENDS, CORPORATE CULTURE AND CAREER",
      description:
        "Webinar on Technology Trends, Corporate Culture and Career organized by the Department if Computer Science, AMU held on 03-07-2021.",
      date: "12/07/2021",
      link: "#tech-trends-webinar",
    },
    {
      id: 37,
      title: "WEBINAR ON COMPETITIVE CODING AND PLACEMENT PREPARATION",
      description:
        "Webinar on 'Competitive Coding and Placement Preparation' in collaboration with PreBytes on July 4, 2020.",
      date: "12/07/2021",
      link: "#competitive-coding-webinar",
    },
    {
      id: 38,
      title: "WORKSHOP ON INTERNET OF THINGS",
      description:
        "One day workshop on Internet of Things was held on 14-03-2020.",
      date: "22/12/2020",
      link: "#iot-workshop-2020",
    },
    {
      id: 39,
      title: "WEBINAR ON AMAZON WEB SERVICES",
      description:
        "Webinar organized by the Department on 'Amazon Web Services (AWS)' in association with APPWARS Technologies on 14th June, 2020.",
      date: "12/07/2021",
      link: "#aws-webinar",
    },
    {
      id: 40,
      title: "WEBINAR ON CIVIL SERVICES",
      description:
        "Free Webinar Titled You too can become an IAS Officer for Civil Services Preparation organized successfully on July 21st, 2020.",
      date: "12/07/2021",
      link: "#civil-services-webinar",
    },
    {
      id: 41,
      title: "ONLINE WEBINAR SERIES",
      description:
        "Free Webinar Titled You too can become an IAS Officer for Civil Services Preparation organized successfully on July 21st, 2020.",
      date: "12/07/2021",
      link: "#online-webinar-series",
    },
    {
      id: 42,
      title:
        "ONLINE SHORT TERM COURSE ON 'PROGRAMMING PRACTICES AND STANDARDS IN INDUSTRY'",
      description:
        "Free 4-Week Online short term course on Programming Practices and Standards in Industry organized successfully on 5 July, 2020 to 29 July, 2020.",
      date: "12/07/2021",
      link: "#programming-practices-course",
    },
    {
      id: 43,
      title: "WEB TALK ON UGC NET/JRF",
      description:
        "A Free Web Talk on How to Crack UGC NET/JRF to prepare effectively for the examination of UGC NET/JRF organized successfully on 7 September, 2020.",
      date: "12/07/2021",
      link: "#ugc-net-jrf-webtalk",
    },
    {
      id: 44,
      title: "ADC CLUB ORGANIZES HACKATHON",
      description:
        "A Virtual Hackathon AMUHACKS 1.0 by ADC Club, Department of Computer Science, AMU, Aligarh organized successfully on 13th September, 2020.",
      date: "12/07/2021",
      link: "#amuhacks-1",
    },
    {
      id: 45,
      title: "ONLINE 'COMMUNICATION SKILLS DEVELOPMENT PROGRAM'",
      description:
        "Online Inaugural Ceremony of two-week online Communication Skills Development Program on 04th October, 2020.",
      date: "12/07/2021",
      link: "#communication-skills-program",
    },
    {
      id: 46,
      title: "ONLINE WORKSHOP ON ‘PROGRAMMING AND DOCUMENTATION WITH R’",
      description:
        "3-days online workshop on 'Programming & Documentation with R' organized by the Department of Computer Science, AMU during 5-7 June, 2021.",
      date: "12/07/2021",
      link: "#r-programming-workshop",
    },
    {
      id: 47,
      title:
        "One Day Seminar on Cyber Crime for Policemen, Police Department, Aligarh",
      description:
        "One Day Seminar on Cyber Crime for Policemen, Police Department, Aligarh on September 26, 2012 organized by Dr. Mohammad Ubaidullah Bokhari.",
      date: "22/12/2020",
      link: "#cyber-crime-seminar-2012",
    },
    {
      id: 48,
      title: "Workshop on ERP Mission, NMEICT",
      description:
        "Workshop on ERP Mission, NMEICT from January 17-18, 2012 Organized by Dr. Mohammad Ubaidullah Bokhari, Principal Investigator, ERP Mission by Department of Computer Science, AMU, Aligarh-202002.",
      date: "22/12/2020",
      link: "#erp-mission-workshop",
    },
  ];

  return (
    <Layout>
      <style>{`
        /* --- EVENTS PAGE STYLES --- */
        .events-container {
          padding: 20px;
          background-color: #ffffff;
          border-radius: 12px;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
          display: flex;
          flex-direction: column;
          gap: 20px;
        }
        .page-title {
          font-size: 2.2rem;
          font-weight: bold;
          color: #004d40;
          text-align: center;
          margin-bottom: 1.5rem;
        }
        .events-list {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 20px;
          padding: 0;
          margin: 0;
          list-style: none;
        }
        .event-card-link {
          text-decoration: none;
          color: inherit;
          display: block;
          transition: transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out;
        }
        .event-card-link:hover {
          transform: translateY(-5px);
          box-shadow: 0 6px 16px rgba(0, 0, 0, 0.1);
        }
        .event-card {
          padding: 20px;
          background-color: #f0f8ff;
          border-radius: 8px;
          border: 1px solid #e0e0e0;
          box-shadow: 0 2px 6px rgba(0, 0, 0, 0.05);
          display: flex;
          flex-direction: column;
          gap: 10px;
          height: 100%;
        }
        .event-title {
          font-size: 1.25rem;
          font-weight: 600;
          color: #004d40;
          margin: 0;
        }
        .event-date {
          font-size: 1rem;
          font-weight: 400;
          color: #00796b;
          font-style: italic;
        }
        .event-description {
          font-size: 1rem;
          color: #333;
          line-height: 1.6;
        }
        .event-organizer {
          font-size: 0.9rem;
          color: #555;
          margin-top: auto; /* Push to the bottom */
        }
        
        /* Responsive adjustments for events list */
        @media (max-width: 600px) {
            .page-title {
                font-size: 1.8rem;
            }
        }
      `}</style>
      <div className="events-container">
        <h1 className="page-title">Seminars, Conferences & Workshops</h1>
        <ul className="events-list">
          {events.map((event) => (
            <li key={event.id}>
              <a href={event.link} className="event-card-link">
                <div className="event-card">
                  <h2 className="event-title">{event.title}</h2>
                  <p className="event-date">Download Date: {event.date}</p>
                  <p className="event-description">{event.description}</p>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </Layout>
  );
};

const App = () => {
  return <SeminarsAndWorkshopsPage />;
};

export default App;
