import './App.css'
import AnimatedText from './components/AnimatedText.jsx'
import Skill from './components/Skill.jsx'
import { FaDiscord } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import { FaInstagram } from 'react-icons/fa6';
import Footer from './components/Footer.jsx';




function App() {

  return (
    <>
      <header className="header">
        <div className='Myname'><AnimatedText text="REOLPortfolio" /></div>

        <div className='navigational-menu'>
          <a href="#Home1"><h2 className='AboutMe'>Home</h2></a>
          <a href="#About1"><h2 className='AboutMe'>About</h2></a>
          <a href="#Skill1"><h2 className='AboutMe'>Experience</h2></a>
          <a href="#Contact"><h2 className='AboutMe'>Contact</h2></a></div>
      </header>

      <body className='body'>
        <section className='intro-section' id='Home1'>
          <div className='intro-container'>
            <div className='intro-column'>
              <div className='intro-section-1'>
                <h1 className='header1'>Hello, I'm <span className='introduction'>Reol</span></h1>
                <p>
                  Welcome to my portfolio website! I'm a passionate developer with a knack for
                  creating dynamic and engaging web experiences. Explore my projects, skills, and get in touch!
                </p>
              </div>
              <div className='intro-section-2'></div>
            </div>
          </div>
        </section>

        <section className='Skills-section' id='About1'>
          <div className='intro-container' >
            <div className='Skill-column'>
              <div className='profilePic'>
                <h2 className='header-2'>About Me</h2>
                <p>
                  A student web and media designer who loves blending creativity with functionality.
                  I create responsive websites, digital graphics, and multimedia projects that deliver both style and purpose.
                  I'm driven by curiosity, constant learning, and the challenge of crafting meaningful visuals.
                </p>
              </div>
            </div>
          </div>
        </section >

        <Skill />

        <section className='contact-section' id='Contact'>
          <div className='intro-container'>
            <h2 className='header-2'>Get in Touch</h2>
            <p className='contact-text'>
              I'm always open to discussing new projects, creative ideas, or opportunities to be part of your visions.
              Feel free to reach out to me via email at <a className='introduction' href="mailto:angelouelimanco1@gmail.com "><span className='email1'>Hello.Re0l@gmail.com</span> </a></p>
            <div className='social-container'>
              <div className='social-card'>
                <div className='social-icon'> <FaDiscord size={69} color="#7289DA" /></div>
                <h3>Discord</h3>
                <a href="https://discord.gg/Ys48JhNyMB" target='_blank'>
                  <button className='social-btn'> Join</button></a>
              </div>
              <div className='social-card'>
                <div className='social-icon'> <FaXTwitter size={69} color="#ebebebff" /></div>
                <h3>Telegram</h3>
                <a href="https://x.com/HaruhicoX" target='_blank'>
                  <button className='social-btn'> Message me</button></a>
              </div>
              <div className='social-card'>
                <div className='social-icon'> <FaInstagram size={69} color="#E1306C" /></div>
                <h3>Instagram</h3>
                <a href="https://www.instagram.com/haru.hico/" target='_blank'>
                  <button className='social-btn'> Message me</button></a>
              </div>

            </div>
          </div>
        </section>
        <footer>
          <Footer />
        </footer>

      </body>
    </>
  )
}

export default App
