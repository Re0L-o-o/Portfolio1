import React from 'react';
import { FaDiscord, FaXTwitter, FaInstagram, FaGithub, FaLinkedin, FaHeart } from 'react-icons/fa6';

const Footer = () => {
    const currentYear = new Date().getFullYear();



    const socialLinks = [
        { icon: <FaDiscord size={30} />, url: 'https://discord.com/invite/Ys48JhNyMB', label: 'Discord' },
        { icon: <FaXTwitter size={30} />, url: 'https://x.com/HaruhicoX', label: 'Twitter' },
        { icon: <FaInstagram size={30} />, url: 'https://instagram.com/yourprofile', label: 'Instagram' },
        { icon: <FaGithub size={30} />, url: 'https://github.com/Re0L-o-o', label: 'GitHub' },
        { icon: <FaLinkedin size={30} />, url: 'https://www.linkedin.com/in/angeluo-elimanco-568313329/', label: 'LinkedIn' }
    ];

    return (
        <footer className="footer">
            <div className="footer-content">

                {/* Social Media Section */}
                <div className="footer-social">
                    <h4 className="footer-title">Connect With Me</h4>
                    <div className="social-icons">
                        {socialLinks.map((social, index) => (
                            <a
                                key={index}
                                href={social.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="social-icon-link"
                                aria-label={social.label}
                            >
                                {social.icon}
                            </a>
                        ))}
                    </div>
                </div>

                {/* Navigation Menu */}
                <div className="footer-nav">
                    <div className='footer-menu'>
                        <a href="#Home1"><h5 className='navMe'>Home</h5></a>
                        <a href="#About1"><h5 className='navMe'>About</h5></a>
                        <a href="#Skill1"><h5 className='navMe'>Experience</h5></a>
                        <a href="#Contact"><h5 className='navMe'>Contact</h5></a>
                    </div>


                </div>

                {/* Copyright */}
                <div className="footer-bottom">
                    <p className="copyright">
                        © {currentYear} Made with <FaHeart className="heart-icon" /> by Reol
                    </p>
                </div>

            </div>
        </footer>
    );
};

export default Footer;