import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { useState } from "react";

const testimonials = [
  {
    quote:
      "Jessica is an exceptional software engineer with whom I’ve had the pleasure of working with at Western Governors University. During our time together on various projects, Jessica consistently demonstrated her technical expertise, strong problem-solving skills, and exceptional collaboration abilities. Jessica approaches challenges with a logical and innovative mindset, finding efficient solutions even for complex technical problems.",
    author: "Courtney Mayberry",
    role: "Software Engineer II, Western Governors University",
    avatar:
      "https://cdn.phototourl.com/anon/2026-12-01-91d49902-0dcd-4cbb-8da0-be57ab1925bd.jpg",
  },
  {
    quote:
      "I had the pleasure of being mentored by Jessica during my time working on frontend development, and I can confidently say that she is one of the most patient, knowledgeable, and approachable professionals I've worked with. Jessica has an incredible ability to break down complex concepts and make them easy to understand. She was always willing to sit down and explain things, no matter how many times we needed to go over them.",
    author: "Diya Mandot",
    role: "Software Engineer Intern, Western Governors University",
    avatar:
      "https://cdn.phototourl.com/anon/2026-12-01-f55390c1-b18a-4fee-aaee-a962452ed78a.jpg",
  },
{
    quote:
      "Jessica helped me optimize my website by providing SEO advice and website development guidance. My business is now visible on a Google search far better with these tips, and is being recognized faster.",
    author: "Ross Bonaficio",
    role: "Business Owner, Las Vegas Forklifts",
    avatar:
      "https://cdn.phototourl.com/anon/2026-12-01-ea2047ab-8aa9-4468-a142-732736a10d31.png",
  },
];    
export const Testimonials = () => {
    const [activeIdx, setActiveIdx] = useState(0);

    const next = () => {
        setActiveIdx((prev) => (prev + 1) % testimonials.length)
    }

    const previous = () => {
        setActiveIdx((prev) => (prev - 1 + testimonials.length) % testimonials.length)
    }
    return ( 
    <section id="testimonials" className="py-32 relative overflow-hidden">
        <div
            className="absolute top-1/2 left-1/2
            w-[800px] h-[800px] bg-primary/5
            rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"
        />
        <div className="container mx-auto
        px-6 relative z-10"
        >
             {/* Section Header */}
        <div
          className="text-center max-w-3xl 
        mx-auto mb-16"
        >
          <span
            className="text-secondary-foreground 
          text-sm font-medium tracking-wider 
          uppercase animate-fade-in"
          >
            What People Say
          </span>
          <h2
            className="text-4xl md:text-5xl 
          font-bold mt-4 mb-6 animate-fade-in 
          animation-delay-100 text-secondary-foreground"
          >
            Kind words from{" "}
            <span
              className="font-serif italic 
            font-normal text-white"
            >
              amazing people.
            </span>
          </h2>
        </div>

        {/* Testimonial Carousel */}
        <div className="max-w-4xl mx-auto">
            <div className="relative">
                {/* Main Testimonial */}
                <div className="glass p-8 rounded-3xl md:p-12 glow-border animate-fade-in animation-delay-200">
                    <div className="absolute -top-4 left-8 w-12 h-12 rounded-full bg-primary flex items-center justify-center">
                        <Quote className="w-6 h-6 text-primary-foreground" />
                    </div>

                    <blockquote className="text-xl md:text-2xl font-medium leading-relaxed mb-8 pt-4">
                        "{testimonials[activeIdx].quote}"
                    </blockquote>

                    <div className="flex items-center gap-4">
                        <img 
                        src={testimonials[activeIdx].avatar}
                        alt={testimonials[activeIdx].author}
                        className="w-14 rounded-full object-cover ring-2 ring-primary/20"
                         />
                         <div className="flex items-center gap-4">
                            <div className="font-semibold">{testimonials[activeIdx].author}</div>
                            <div className="text-sm text-muted-foreground">{testimonials[activeIdx].role}</div>
                         </div>
                    </div>
                </div>
            </div>

            {/* Testimonial Navigations */}
            <div className="flex items-center justify-center gap-4 mt-8">
                <button 
                className="p-3 rounded-full glass hover:bg-primary/10 hover:text-primary transition-all"
                onClick={previous}
                >
                    <ChevronLeft />
                </button>

                <div className="flex gap-2">
                    {testimonials.map((_, idx) => (
                    <button 
                        onClick={() => setActiveIdx(idx)}
                        className={`w-2 h-2 rounded-full transition-all duration-300 
                            ${idx === activeIdx 
                                ? "w-8 bg-primary" 
                                : "bg-muted-foreground/30 hover:bg-muted-foreground/50"
                            }`}
                    />
                ))}
                </div>

                <button 
                className="p-3 rounded-full glass hover:bg-primary/10 hover:text-primary transition-all"
                onClick={next}
                >
                    <ChevronRight />
                </button>
            </div>
        </div>

        </div>
    </section> 
    );
};