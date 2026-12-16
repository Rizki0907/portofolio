import { useState, useEffect } from "react";
import { FiBriefcase, FiAward } from "react-icons/fi";
import {
  SiPytorch,
  SiScikitlearn,
  SiFastapi,
  SiSupabase,
  SiLooker,
  SiR,
} from "react-icons/si";
import { VscAzure } from "react-icons/vsc";
import ProfileCard from "./components/ProfileCard/ProfileCard";
import ShinyText from "./components/ShinyText/ShinyText";
import BlurText from "./components/BlurText/BlurText";
import TechProfile from "./components/TechProfile/TechProfile";
import {
  listTools,
  listProyek,
  listExperience,
  listAchievements,
} from "./data";
import ChromaGrid from "./components/ChromaGrid/ChromaGrid";
import ProjectModal from "./components/ProjectModal/ProjectModal";
import Aurora from "./components/Aurora/Aurora";
import Contact from "./components/Contact/Contact";

const TOOL_ICONS = {
  pytorch: SiPytorch,
  sklearn: SiScikitlearn,
  fastapi: SiFastapi,
  supabase: SiSupabase,
  looker: SiLooker,
  r: SiR,
  azure: VscAzure,
};

function App() {
  const [selectedProject, setSelectedProject] = useState(null);

  const handleProjectClick = (project) => {
    setSelectedProject(project);
  };

  const handleCloseModal = () => {
    setSelectedProject(null);
  };

  const handleContactClick = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    const isReload =
      performance.getEntriesByType("navigation")[0]?.type === "reload";

    if (isReload && window.location.hash) {
      const baseUrl = window.location.origin + window.location.pathname;
      window.location.replace(baseUrl);
    }
  }, []);

  return (
    <>
      <div className="absolute top-0 left-0 w-full h-full -z-10">
        <Aurora
          colorStops={["#577870", "#1F97A6", "#127B99"]}
          blend={0.5}
          amplitude={1.0}
          speed={0.5}
        />
      </div>
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero */}
        <div className="hero grid md:grid-cols-2 items-center pt-10 xl:gap-0 gap-6 grid-cols-1">
          <div className="animate__animated animate__fadeInUp animate__delay-3s">
            <div className="flex items-center gap-3 mb-6 bg-zinc-800 w-fit p-4 rounded-2xl">
              <img
                src="./assets/piji1.png"
                alt="Rizki Piji Fathoni"
                className="w-10 rounded-md"
              />
              <q>Avoid or just undertake it</q>
            </div>
            <h1 className="text-5xl font-bold mb-6">
              <ShinyText
                text="Hi I'm Rizki Piji Fathoni"
                disabled={false}
                speed={3}
                className="custom-class"
              />
            </h1>
            <BlurText
              text="I am a 5th-semester Data Science student at Universitas Negeri Surabaya (GPA 3.89/4.00) building web analytics dashboards, machine learning pipelines, and applied data solutions. My work spans an internship at Dinas Kelautan dan Perikanan Provinsi Jawa Timur, 10+ freelance analytics projects, and national competition honors including IKMS 2026 Silver Medal, ISFEST 2026 1st Place, and GEMASTIK XIX National Finalist."
              delay={45}
              animateBy="words"
              direction="top"
              className="mb-6 text-zinc-200 leading-relaxed"
            />
            <div className="flex flex-col sm:flex-row items-center gap-4 mt-6">
              {/* Download CV */}
              <a
                href="./assets/CV.pdf"
                download="CV_Rizki_Piji_Fathoni.pdf"
                className="group relative px-8 py-3 rounded-full bg-zinc-900 overflow-hidden transition-transform duration-300 hover:scale-105 hover:shadow-[0_0_20px_rgba(139,92,246,0.5)] active:scale-95 border border-transparent"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-violet-600 to-cyan-500 opacity-20 group-hover:opacity-100 transition-opacity duration-300 blur-md"></div>
                <div className="absolute inset-0 rounded-full border border-violet-500/50 group-hover:border-transparent transition-colors"></div>
                <div className="relative flex items-center gap-2 font-bold text-white z-10">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5 transition-transform group-hover:translate-y-1"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                    />
                  </svg>
                  <span>Download CV</span>
                </div>
              </a>

              {/* Explore Projects */}
              <a
                href="#project"
                className="group relative px-8 py-3 rounded-full bg-white/5 backdrop-blur-sm border border-white/10 overflow-hidden transition-transform duration-300 hover:bg-white/10 hover:border-white/30 hover:scale-105 active:scale-95"
              >
                <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-12"></div>
                <div className="relative flex items-center gap-2 font-semibold text-zinc-300 group-hover:text-white transition-colors">
                  <span>Explore My Projects</span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5 transition-transform group-hover:translate-x-1"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17 8l4 4m0 0l-4 4m4-4H3"
                    />
                  </svg>
                </div>
              </a>
            </div>
          </div>
          <div className="md:ml-auto animate__animated animate__fadeInUp animate__delay-4s">
            <ProfileCard
              name="Rizki Piji Fathoni"
              title="Data Science & Analytics"
              handle="Rizki0907"
              status="Open for Internship"
              contactText="Contact Me"
              avatarUrl="./assets/piji.png"
              showUserInfo={true}
              enableTilt={true}
              enableMobileTilt={false}
              onContactClick={handleContactClick}
            />
          </div>
        </div>

        {/* About Me */}
        <div
          className="mt-15 mx-auto w-full max-w-[1600px] rounded-3xl border-[5px] border-violet-500/40 shadow-[0_0_30px_rgba(168,85,247,0.4)] bg-gradient-to-br from-[#0a0a0a] via-[#111111] to-[#1a1a1a] p-6"
          id="about"
        >
          <div
            className="flex flex-col md:flex-row items-center justify-between gap-10 pt-0 px-8"
            data-aos="fade-up"
            data-aos-duration="1000"
            data-aos-once="true"
          >
            <div className="basis-full md:basis-7/12 pr-0 md:pr-8 border-b md:border-b-0 md:border-r border-violet-500/30">
              <div className="flex-1 text-left">
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-5">
                  About Me
                </h2>

                <BlurText
                  text="I turn operational problems into working data products, from SQL pipelines and interactive BI dashboards to GBDT, NLP, Computer Vision, and Graph Neural Network models. At DKP Provinsi Jawa Timur, I built a centralized web dashboard covering fisheries data across 38 cities and regencies. Outside campus and competitions, I complete freelance analytics and reporting automation projects with 5-star client ratings and previously mentored 70+ students as a Basic Programming Teaching Assistant at UNESA. I am open to internship opportunities in Data Analytics, Data Science, and AI/IT engineering."
                  delay={35}
                  animateBy="words"
                  direction="top"
                  className="text-base md:text-lg leading-relaxed mb-10 text-gray-300"
                />

                <div className="flex flex-col sm:flex-row items-center sm:justify-between text-center sm:text-left gap-y-8 sm:gap-y-0 mb-4 w-full">
                  <div>
                    <h3 className="text-3xl md:text-4xl font-semibold mb-1">
                      20<span className="text-violet-500">+</span>
                    </h3>
                    <p className="text-zinc-300">Projects Completed</p>
                  </div>
                  <div>
                    <h3 className="text-3xl md:text-4xl font-semibold mb-1">
                      6<span className="text-violet-500">+</span>
                    </h3>
                    <p className="text-zinc-300">National Awards & Finals</p>
                  </div>
                  <div
                    data-aos="fade-up"
                    data-aos-duration="1000"
                    data-aos-delay="400"
                    data-aos-once="true"
                  >
                    <h3 className="text-3xl md:text-4xl font-semibold mb-1">
                      3.89<span className="text-violet-500">/4.00</span>
                    </h3>
                    <p className="text-zinc-300">GPA (Semester 5)</p>
                  </div>
                </div>

                <ShinyText
                  text="Working with heart, creating with mind."
                  disabled={false}
                  speed={3}
                  className="text-sm md:text-base text-violet-400"
                />
              </div>
            </div>

            <div className="basis-full md:basis-5/12 pl-0 md:pl-8 overflow-visible max-w-full flex justify-center items-center py-10">
              <TechProfile />
            </div>
          </div>
        </div>

        {/* Experience & National Competitions */}
        <section className="mt-28" id="experience">
          <h2
            className="text-4xl/snug font-bold mb-3"
            data-aos="fade-up"
            data-aos-duration="1000"
            data-aos-once="true"
          >
            Experience &amp; Achievements
          </h2>
          <p
            className="max-w-2xl text-base/loose opacity-60 mb-12"
            data-aos="fade-up"
            data-aos-duration="1000"
            data-aos-delay="200"
            data-aos-once="true"
          >
            Internship, freelance analytics, teaching, and national competition milestones through Semester 5.
          </p>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Work & Organization Experience */}
            <div
              className="rounded-2xl border border-zinc-800 bg-zinc-900/60 backdrop-blur-md p-6 sm:p-8"
              data-aos="fade-up"
              data-aos-duration="1000"
              data-aos-once="true"
            >
              <div className="flex items-center gap-3 mb-6">
                <span className="p-2.5 rounded-xl bg-cyan-500/15 text-cyan-400 border border-cyan-500/30">
                  <FiBriefcase size={20} />
                </span>
                <h3 className="text-2xl font-bold text-white">Experience</h3>
              </div>

              <div className="space-y-6">
                {listExperience.map((item) => (
                  <div
                    key={item.id}
                    className="border-l-2 border-cyan-500/40 pl-4"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h4 className="text-lg font-semibold text-white">
                        {item.role}
                      </h4>
                      <span className="text-xs font-mono text-cyan-400">
                        {item.period}
                      </span>
                    </div>
                    <p className="text-sm text-zinc-400 mb-2">
                      {item.org} · {item.location}
                    </p>
                    <p className="text-sm text-zinc-300 leading-relaxed">
                      {item.summary}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Competitions & Honors */}
            <div
              className="rounded-2xl border border-zinc-800 bg-zinc-900/60 backdrop-blur-md p-6 sm:p-8"
              data-aos="fade-up"
              data-aos-duration="1000"
              data-aos-delay="150"
              data-aos-once="true"
            >
              <div className="flex items-center gap-3 mb-6">
                <span className="p-2.5 rounded-xl bg-violet-500/15 text-violet-400 border border-violet-500/30">
                  <FiAward size={20} />
                </span>
                <h3 className="text-2xl font-bold text-white">
                  Competitions &amp; Honors
                </h3>
              </div>

              <div className="space-y-5">
                {listAchievements.map((item) => (
                  <div
                    key={item.id}
                    className="border-l-2 border-violet-500/40 pl-4"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h4 className="text-base sm:text-lg font-semibold text-white">
                        {item.award}
                      </h4>
                      <span className="text-xs font-mono text-violet-400">
                        {item.period}
                      </span>
                    </div>
                    <p className="text-sm text-zinc-400 mb-1.5">{item.event}</p>
                    <p className="text-sm text-zinc-300 leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Tools & Technologies */}
        <div className="tools mt-28">
          <h2
            className="text-4xl/snug font-bold mb-4"
            data-aos="fade-up"
            data-aos-duration="1000"
            data-aos-once="true"
          >
            Tools &amp; Technologies
          </h2>
          <p
            className="max-w-xl text-base/loose opacity-60"
            data-aos="fade-up"
            data-aos-duration="1000"
            data-aos-delay="200"
            data-aos-once="true"
          >
            Core stack across machine learning, analytics, BI dashboards, web apps, and cloud pipelines.
          </p>
          <div className="tools-box mt-12 grid lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-4">
            {listTools.map((tool) => {
              const IconComponent = tool.iconKey
                ? TOOL_ICONS[tool.iconKey]
                : null;
              return (
                <div
                  key={tool.id}
                  data-aos="fade-up"
                  data-aos-duration="800"
                  data-aos-delay={tool.dad}
                  data-aos-once="true"
                  className="flex items-center gap-4 p-4 border border-zinc-700 rounded-xl bg-zinc-900/60 backdrop-blur-md hover:bg-zinc-800/80 transition-colors duration-300 group shadow-lg"
                >
                  {tool.gambar ? (
                    <img
                      src={tool.gambar}
                      alt={tool.nama}
                      className="w-14 h-14 object-contain bg-zinc-800 p-2 rounded-lg group-hover:bg-zinc-900 transition-colors duration-300 shrink-0"
                    />
                  ) : IconComponent ? (
                    <div
                      className="w-14 h-14 flex items-center justify-center bg-zinc-800 p-2 rounded-lg group-hover:bg-zinc-900 transition-colors duration-300 shrink-0"
                      style={{ color: tool.iconColor || "#e4e4e7" }}
                    >
                      <IconComponent size={32} />
                    </div>
                  ) : null}
                  <div className="flex flex-col overflow-hidden">
                    <div className="truncate">
                      <ShinyText
                        text={tool.nama}
                        disabled={false}
                        speed={3}
                        className="text-lg font-semibold block"
                      />
                    </div>
                    <p className="text-sm text-zinc-400 truncate">{tool.ket}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Projects */}
        <div
          className="proyek mt-28 py-6"
          id="project"
          data-aos="fade-up"
          data-aos-duration="1000"
          data-aos-once="true"
        ></div>
        <h2
          className="text-center text-4xl font-bold mb-2"
          data-aos="fade-up"
          data-aos-duration="1000"
          data-aos-once="true"
        >
          Projects
        </h2>
        <p
          className="text-base/loose text-center opacity-60 max-w-2xl mx-auto"
          data-aos="fade-up"
          data-aos-duration="1000"
          data-aos-delay="200"
          data-aos-once="true"
        >
          Selected competition systems, internship dashboards, and Semester 3 to 5 Data Science projects with source code and live demos.
        </p>
        <div className="proyek-box mt-14">
          <div
            style={{ height: "auto", position: "relative" }}
            data-aos="fade-up"
            data-aos-duration="1000"
            data-aos-delay="300"
            data-aos-once="true"
          >
            <ChromaGrid
              items={listProyek}
              onItemClick={handleProjectClick}
              radius={500}
              damping={0.45}
              ease="power3.out"
            />
          </div>
        </div>

        {/* Contact */}
        <div className="kontak mt-32 pb-20 px-4" id="contact">
          <h2
            className="text-4xl mb-2 font-bold text-center"
            data-aos="fade-up"
            data-aos-duration="1000"
            data-aos-once="true"
          >
            Get In Touch
          </h2>
          <p
            className="text-base text-center mb-16 opacity-60"
            data-aos="fade-up"
            data-aos-duration="1000"
            data-aos-delay="200"
            data-aos-once="true"
          >
            Open to internships in Data Analytics, Data Science, or AI/IT engineering, as well as project collaborations.
          </p>

          <div
            data-aos="fade-up"
            data-aos-duration="1000"
            data-aos-delay="300"
            data-aos-once="true"
          >
            <Contact />
          </div>
        </div>
      </main>

      <ProjectModal
        isOpen={!!selectedProject}
        onClose={handleCloseModal}
        project={selectedProject}
      />
    </>
  );
}

export default App;
