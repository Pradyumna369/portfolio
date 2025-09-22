'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { 
  Menu, 
  X, 
  Github, 
  Linkedin, 
  Mail, 
  Phone, 
  Download,
  Code,
  Database,
  Cloud,
  GraduationCap,
  Briefcase,
  Award,
  ChevronDown
} from 'lucide-react'

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'experience', 'projects', 'contact']
      const scrollPosition = window.scrollY + 100

      for (const section of sections) {
        const element = document.getElementById(section)
        if (element) {
          const { offsetTop, offsetHeight } = element
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section)
            break
          }
        }
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
    setIsMenuOpen(false)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-2xl font-bold gradient-text"
            >
              Pradyumna Nunna
            </motion.div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex space-x-8">
              {['home', 'about', 'experience', 'projects', 'contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className={`capitalize transition-colors duration-200 ${
                    activeSection === item
                      ? 'text-primary-600 font-semibold'
                      : 'text-gray-600 hover:text-primary-600'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>

            {/* Mobile menu button */}
            <button
              className="md:hidden p-2"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden bg-white border-t border-gray-200"
          >
            <div className="px-4 py-2 space-y-2">
              {['home', 'about', 'experience', 'projects', 'contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className={`block w-full text-left capitalize py-2 px-4 rounded-lg transition-colors duration-200 ${
                    activeSection === item
                      ? 'text-primary-600 font-semibold bg-primary-50'
                      : 'text-gray-600 hover:text-primary-600 hover:bg-gray-50'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="space-y-4">
              <h1 className="text-5xl md:text-7xl font-bold text-gray-900">
                Hi, I&apos;m{' '}
                <span className="gradient-text">Pradyumna</span>
              </h1>
              <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto">
                Computer Systems Engineering Graduate Student at Northeastern University
              </p>
              <p className="text-lg text-gray-500 max-w-2xl mx-auto">
                Passionate about building scalable web applications and seeking full-time software engineering opportunities
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => scrollToSection('contact')}
                className="bg-primary-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors duration-200"
              >
                Get In Touch
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => scrollToSection('projects')}
                className="border-2 border-primary-600 text-primary-600 px-8 py-3 rounded-lg font-semibold hover:bg-primary-600 hover:text-white transition-colors duration-200"
              >
                View My Work
              </motion.button>
            </div>

            <div className="flex justify-center space-x-6 pt-8">
              <motion.a
                whileHover={{ scale: 1.1 }}
                href="https://github.com/pradyumnanunna"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-600 hover:text-primary-600 transition-colors duration-200"
              >
                <Github size={32} />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.1 }}
                href="https://linkedin.com/in/pradyumnanunna"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-600 hover:text-primary-600 transition-colors duration-200"
              >
                <Linkedin size={32} />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.1 }}
                href="mailto:nunna.pr@northeastern.edu"
                className="text-gray-600 hover:text-primary-600 transition-colors duration-200"
              >
                <Mail size={32} />
              </motion.a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1 }}
            className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          >
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <ChevronDown size={32} className="text-gray-400" />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">About Me</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              A dedicated Computer Systems Engineering graduate student with a passion for full-stack development
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Education</h3>
                <div className="space-y-4">
                  <div className="card-hover p-6 rounded-lg border border-gray-200 bg-gray-50">
                    <div className="flex items-start space-x-4">
                      <GraduationCap className="text-primary-600 mt-1" size={24} />
                      <div>
                        <h4 className="font-semibold text-gray-900">Northeastern University</h4>
                        <p className="text-gray-600">Master of Science in Computer Systems Engineering</p>
                        <p className="text-sm text-gray-500">Sep 2023 - May 2025</p>
                        <p className="text-sm text-gray-600 mt-2">
                          Coursework: OOP, Web design and UX, Cloud Computing, Data Structures and Algorithms, Data networking
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="card-hover p-6 rounded-lg border border-gray-200 bg-gray-50">
                    <div className="flex items-start space-x-4">
                      <GraduationCap className="text-primary-600 mt-1" size={24} />
                      <div>
                        <h4 className="font-semibold text-gray-900">Gayatri Vidya Parishad College of Engineering</h4>
                        <p className="text-gray-600">Bachelor of Technology in Mechanical Engineering</p>
                        <p className="text-sm text-gray-500">Aug 2014 - Apr 2018</p>
                        <p className="text-sm text-gray-600 mt-2">
                          Coursework: C, MATLAB, Engineering Mechanics, Computer Programming, Mechatronics, Robotics
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Technical Skills</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="card-hover p-4 rounded-lg border border-gray-200 bg-gray-50">
                  <Code className="text-primary-600 mb-2" size={24} />
                  <h4 className="font-semibold text-gray-900 mb-2">Frontend</h4>
                  <p className="text-sm text-gray-600">
                    React, Next.js, Redux Toolkit, TypeScript, JavaScript, Material UI, Tailwind CSS
                  </p>
                </div>
                <div className="card-hover p-4 rounded-lg border border-gray-200 bg-gray-50">
                  <Database className="text-primary-600 mb-2" size={24} />
                  <h4 className="font-semibold text-gray-900 mb-2">Backend</h4>
                  <p className="text-sm text-gray-600">
                    Node.js, Express.js, Spring Boot, REST APIs, GraphQL, Java, Python
                  </p>
                </div>
                <div className="card-hover p-4 rounded-lg border border-gray-200 bg-gray-50">
                  <Cloud className="text-primary-600 mb-2" size={24} />
                  <h4 className="font-semibold text-gray-900 mb-2">Cloud & DevOps</h4>
                  <p className="text-sm text-gray-600">
                    AWS (EC2, S3, RDS, Lambda), Docker, Terraform, GitHub Actions, CI/CD
                  </p>
                </div>
                <div className="card-hover p-4 rounded-lg border border-gray-200 bg-gray-50">
                  <Database className="text-primary-600 mb-2" size={24} />
                  <h4 className="font-semibold text-gray-900 mb-2">Databases</h4>
                  <p className="text-sm text-gray-600">
                    MySQL, MongoDB, PostgreSQL, OracleDB, Redis
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="section-padding bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Work Experience</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Professional experience in software development and teaching
            </p>
          </motion.div>

          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="card-hover p-8 rounded-lg border border-gray-200 bg-white"
            >
              <div className="flex items-start space-x-4">
                <Briefcase className="text-primary-600 mt-1" size={24} />
                <div className="flex-1">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                    <h3 className="text-xl font-bold text-gray-900">Graduate Teaching Assistant</h3>
                    <span className="text-primary-600 font-semibold">Sep 2024 - Apr 2025</span>
                  </div>
                  <p className="text-gray-600 mb-4">Northeastern University</p>
                  <ul className="space-y-2 text-gray-700">
                    <li>• Guided students in troubleshooting and debugging system and network issues in Connected Devices course</li>
                    <li>• Conducted detailed code reviews for assignments in Python and Java, offering targeted debugging support</li>
                    <li>• Simplified complex technical concepts in IoT device development and cloud tier architecture</li>
                  </ul>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="card-hover p-8 rounded-lg border border-gray-200 bg-white"
            >
              <div className="flex items-start space-x-4">
                <Briefcase className="text-primary-600 mt-1" size={24} />
                <div className="flex-1">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                    <h3 className="text-xl font-bold text-gray-900">Software Engineer</h3>
                    <span className="text-primary-600 font-semibold">Jan 2020 – Dec 2022</span>
                  </div>
                  <p className="text-gray-600 mb-4">Tata Consultancy Services</p>
                  <ul className="space-y-2 text-gray-700">
                    <li>• Collaborated with UX teams to design responsive workflows using React, Next.js, and Redux</li>
                    <li>• Built reusable React components, optimizing performance and reducing page load time by 25%</li>
                    <li>• Developed RESTful APIs using Node.js and Express, reducing backend response times by 35%</li>
                    <li>• Maintained 95% on-time sprint completion rate across 18+ development iterations</li>
                    <li>• Achieved 90% code coverage with Jest and React Testing Library</li>
                  </ul>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Academic Projects</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Showcasing my technical skills through hands-on projects
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="card-hover p-6 rounded-lg border border-gray-200 bg-gray-50"
            >
              <Award className="text-primary-600 mb-4" size={32} />
              <h3 className="text-xl font-bold text-gray-900 mb-3">Library Management System</h3>
              <p className="text-gray-600 mb-4">Jan 2025 - Apr 2025</p>
              <ul className="space-y-2 text-gray-700 text-sm">
                <li>• Web-based system using Spring Boot and Maven</li>
                <li>• Implemented CRUD operations with DAO pattern and Hibernate ORM</li>
                <li>• Deployed on Tomcat with PostgreSQL database</li>
                <li>• Transaction management ensuring ACID compliance</li>
              </ul>
              <div className="flex flex-wrap gap-2 mt-4">
                <span className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-xs">Spring Boot</span>
                <span className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-xs">PostgreSQL</span>
                <span className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-xs">Hibernate</span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="card-hover p-6 rounded-lg border border-gray-200 bg-gray-50"
            >
              <Award className="text-primary-600 mb-4" size={32} />
              <h3 className="text-xl font-bold text-gray-900 mb-3">AI-Powered Blog Generator</h3>
              <p className="text-gray-600 mb-4">Jan 2024 - Apr 2024</p>
              <ul className="space-y-2 text-gray-700 text-sm">
                <li>• Full-stack React SPA with GPT-4 API integration</li>
                <li>• Custom prompt engineering with tone/style control</li>
                <li>• Backend APIs with Node.js and MongoDB</li>
                <li>• Automatic AI-generated summaries and previews</li>
              </ul>
              <div className="flex flex-wrap gap-2 mt-4">
                <span className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-xs">React</span>
                <span className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-xs">Node.js</span>
                <span className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-xs">MongoDB</span>
                <span className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-xs">OpenAI API</span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
              className="card-hover p-6 rounded-lg border border-gray-200 bg-gray-50"
            >
              <Award className="text-primary-600 mb-4" size={32} />
              <h3 className="text-xl font-bold text-gray-900 mb-3">Cloud-Based User Management</h3>
              <p className="text-gray-600 mb-4">Sep 2024 - Dec 2024</p>
              <ul className="space-y-2 text-gray-700 text-sm">
                <li>• Scalable web application on AWS infrastructure</li>
                <li>• Real-time data processing with SSL security</li>
                <li>• Infrastructure management using Terraform</li>
                <li>• CloudWatch monitoring and observability</li>
              </ul>
              <div className="flex flex-wrap gap-2 mt-4">
                <span className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-xs">AWS</span>
                <span className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-xs">Terraform</span>
                <span className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-xs">EC2</span>
                <span className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-xs">RDS</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section-padding bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Get In Touch</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              I&apos;m actively seeking full-time software engineering opportunities. Let&apos;s connect!
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <div className="card-hover p-6 rounded-lg border border-gray-200 bg-white">
                <div className="flex items-center space-x-4">
                  <Mail className="text-primary-600" size={24} />
                  <div>
                    <h3 className="font-semibold text-gray-900">Email</h3>
                    <a href="mailto:nunna.pr@northeastern.edu" className="text-gray-600 hover:text-primary-600">
                      nunna.pr@northeastern.edu
                    </a>
                  </div>
                </div>
              </div>

              <div className="card-hover p-6 rounded-lg border border-gray-200 bg-white">
                <div className="flex items-center space-x-4">
                  <Phone className="text-primary-600" size={24} />
                  <div>
                    <h3 className="font-semibold text-gray-900">Phone</h3>
                    <a href="tel:+18573967207" className="text-gray-600 hover:text-primary-600">
                      (857) 396-7207
                    </a>
                  </div>
                </div>
              </div>

              <div className="card-hover p-6 rounded-lg border border-gray-200 bg-white">
                <div className="flex items-center space-x-4">
                  <Linkedin className="text-primary-600" size={24} />
                  <div>
                    <h3 className="font-semibold text-gray-900">LinkedIn</h3>
                    <a 
                      href="https://linkedin.com/in/pradyumnanunna" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-gray-600 hover:text-primary-600"
                    >
                      linkedin.com/in/pradyumnanunna
                    </a>
                  </div>
                </div>
              </div>

              <div className="card-hover p-6 rounded-lg border border-gray-200 bg-white">
                <div className="flex items-center space-x-4">
                  <Github className="text-primary-600" size={24} />
                  <div>
                    <h3 className="font-semibold text-gray-900">GitHub</h3>
                    <a 
                      href="https://github.com/pradyumnanunna" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-gray-600 hover:text-primary-600"
                    >
                      github.com/pradyumnanunna
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="card-hover p-8 rounded-lg border border-gray-200 bg-white">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Download Resume</h3>
                <p className="text-gray-600 mb-6">
                  Get a copy of my detailed resume for your records
                </p>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-primary-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors duration-200 flex items-center space-x-2 mx-auto"
                >
                  <Download size={20} />
                  <span>Download PDF</span>
                </motion.button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gray-400">
            © 2025 Pradyumna Nunna. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  )
}
