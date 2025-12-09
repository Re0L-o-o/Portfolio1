
import React, { useState, useEffect } from "react";
import "./Skill.css";


const skillsData = [
    {
        name: "HTML5",
        description: "The standard markup language for creating structured content on the web. I use HTML5 to build clean, semantic, and accessible foundations for every webpage, and HTML is my first project reason why i got into tech world. ",
        images: ["src/img/image.png", "src/img/img2.png"],
        alt: "HTML5 project",
    },

    {  
        name: "CSS3", 
        description: " A styling language used to design and visually enhance websites. I use CSS3 to create responsive layouts, animations, and modern UI designs. ",
        images: ["src/img/css1.png", "src/img/css.png"],
        alt: "CSS3 project",
     },

    {   name: "JavaScript", 
        description: "A powerful programming language that adds interactivity and logic to websites. I use JavaScript to create dynamic features, UI behaviors, and real-time functionality.",
        images: ["src/img/javascript1.png", "src/img/javascript.png"],
        alt: "JavaScript project",
     },

    {   name: "React.js", 
        description: "A modern JavaScript library for building fast and interactive user interfaces. I use React to create reusable components and smooth, responsive app experiences.",
        images: ["src/img/react1.png", "src/img/react2.png"],
        alt: "React.js project",},

    {   name: "Adobe Photoshop", 
        description: "A professional tool for graphic design and digital editing. I use Photoshop to create layouts, assets, posters, and high-quality graphics.",
        images: ["src/img/photoshop1.png", "src/img/photoshop2.png"],
        alt: "Adobe Photoshop project",
     },
    {   name: "Adobe Premiere", 
        description: "A video editing software used for producing clean and cinematic edits. I use Premiere to create multimedia content, school projects, and polished video outputs.",
        images: ["src/img/AP1.png", "src/img/AP2.png"],
        alt: "Adobe Premiere project",
    },

    {   name: "Clip Studio", 
        description: "A digital illustration software for drawing, painting, and character artwork. I use Clip Studio for creative projects, concept art, and visual designs." ,
        images: ["src/img/CS1.png", "src/img/CS2.png"],
        alt: "Clip Studio project",
     },
    {   name: "Koikatsu",  
        description: "A 3D character maker used for scene rendering and visual storytelling. I use Koikatsu to create stylized scenes, characters, and concepts for media-related projects.",
        images: ["src/img/KK1.png", "src/img/KK2.png"],
        alt: "Koikatsu project",
    },
    {   name: "Figma", 
        description: "A collaborative UI/UX design tool. I use Figma to make prototypes, wireframes, and clean user interface designs for websites and applications."  ,
        images: ["src/img/Figma1.png", "src/img/Figma2.png"],
        alt: "Figma project",
    },  
];


export default function Skill() {
    const [selected, setSelected] = useState(skillsData[0]);
    const [slideIndex, setSlideIndex] = useState(0);

    // Automatically change slideshow image
    useEffect(() => {
        if (!selected.images || selected.images.length === 0) return;

        const interval = setInterval(() => {
            setSlideIndex((prev) =>
                (prev + 1) % selected.images.length
            );
        }, 2500);

        return () => clearInterval(interval);
    }, [selected]);

    return (
        <section className="Skills-section">
            <div className="container" id="Skill1">
                <div className="Skill-column1">
                    <div className="skillLIST">
                        <h2 className="header-2">Skill & Experience</h2>

                        <div className="skill-container">

                            {/* LEFT SIDE — LIST */}
                            <div className="category">
                                  <ul className="skill-1">
                                    {skillsData.map((skill) => (
                                        <li
                                            key={skill.name}
                                            onClick={() => {
                                                setSelected(skill);
                                                setSlideIndex(0); 
                                            }}
                                        >
                                            {skill.name}
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div className="category skill-description">
                                <h3>{selected.name}</h3>
                                <p className="text2">{selected.description}</p>

                                {selected.images && selected.images.length > 0 && (
                                    <div className="slideshow">
                                        <img
                                            key={selected.images[slideIndex]}
                                            src={selected.images[slideIndex]}
                                            alt={selected.alt}
                                            className="slide-img"
                                        />
                                    </div>
                                )}
                            </div>

                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}