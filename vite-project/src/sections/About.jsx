import { Code2, Lightbulb, Rocket, Users } from "lucide-react";
const highlights = [
    {
        icon: Code2,
        titile: "Clean Code",
        description:
            "I write clean, maintainable code that follows best practices and coding standards.",
    },
    {
    icon: Rocket,
    title: "Performance",
    description:
      "Optimizing for speed and delivering lightning-fast user experiences.",
  },
  {
    icon: Users,
    title: "Collaboration",
    description: "Working closely with teams to bring ideas to life.",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    description:
      "Staying ahead with the latest technologies and best practices.",
  },
];

export const About = () => {
    return (
    <section id="about" className="py-32 relative overflow-hidden">
        <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left Column*/}
            <div className="space-y-8">
                <div className="animate-fade-in">
                <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase animate-fade-in">About Me</span>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold leading-tight animate-fade-in animation-delay-100 text-secondary-foreground">
                Building the future, {" "}
                <span className="font-serif italic font-normal text-white">
                     one line of code at a time.
                </span>
            </h2>

            <div className="space-y-4 text-muted-foreground animate-fade-in animation-delay-200">
                <p>
                    Watching the code compile and piece together several components in an end-to-end
                    system integration is why I love what I do as a Software Engineer. 
                    My career started out with my love for puzzles and creating profile pages 
                    during peak Y2K blogging days with HTML and CSS. From there, I wanted to learn more
                    about software and had an overall curiousity for how things work on the web. 
                </p>
                <p>
                    Now I have 4 years of Software Engineer experience under my belt, but the 
                    simplicity of code and building software still keeps me going. I specialize in Angular, Node.js, TypeScript, 
                    and Java, supporting Enterprise systems with my love of complex　system integrations. 
                    I untangle the spaghetti code and dig into the messy problems to find answers. 
                    I seek new opportunities that will allow me to grow my passion for software as well as 
                    learn new technologies along the way. 
                </p>
            </div>

            <div className="glass rounded-2xl p-6 glow-border animate-fade-in animation-delay-300">
                <p className="text-lg font-medium italic text-foreground">
                    "My mission is to not only build functional products that are quality tested, but to 
                    solve genuine problems for businesses by untangling complex system integrations
                    and providing simple solutions that save a business time and money."
                </p>
            </div>
            </div>

            {/* Right Column -Highlights */}
            <div className="grid sm:grid-cols-2 gap-6">
                {highlights.map((item, idx) => (
                    <div 
                    key={idx} 
                    className="glass p-6 rounded-2xl animate-fade-in" 
                    style={{animationDelay: `${(idx + 1) * 100}ms` }}>
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 hover:bg-primary/20">
                        <item.icon className="w-6 h-6 text-primary" />
                        </div>
                    <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                    </div>
                ))}
            </div>
            </div>
        </div>
    </section>
    );
};