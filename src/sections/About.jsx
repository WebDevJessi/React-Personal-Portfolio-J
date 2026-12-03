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
                    Watching lines of code come together to create something bigger has always been one of my favorite parts of being a 
                    Software Engineer. My interest in technology started with
                    a love for puzzles and creating profile pages during the peak Y2K blogging days, 
                    experimenting with HTML and CSS long before I knew where that curiosity would lead. 
                    I've always been fascinated by how things work behind the scenes, especially on the web, 
                    and that curiosity eventually grew into a career in software development.
                </p>
                <p>
                    With 4+ years of professional experience, I still find the same excitement in writing code, 
                    solving problems, and seeing all the pieces come together. I primarily work with Angular, Node.js, TypeScript, 
                    and Java, building and supporting enterprise applications with a particular interest in complex system integrations. 
                    I enjoy digging into the messy problems, untangling spaghetti code, and figuring out how to make things work better.
                    I'm always looking for opportunities to keep learning, take on new challenges, and work with technologies that push
                     me to grow as an engineer.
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