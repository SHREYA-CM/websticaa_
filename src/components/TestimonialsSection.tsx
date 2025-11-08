import { Card } from "@/components/ui/card";
import { Quote } from "lucide-react";

const testimonials = [
  {
    text: "Salim and his team were impressive on our project. Not only their execution was at the level of top agencies (previously worked with IDG, newmedia, baunfire), but they also brought their experience, instinct, and taste to the table to completely go overboard and offer a radical vision.\n\nAs a CTO for 20 years, I rarely had a good experience with top agencies around the globe, Salim and his team won me over with their open clear communication, technical insights, and delivery consistency along this months-long project.",
    author: "Romain T",
    role: "Co-founder - e54.io",
    avatar: "https://cdn.prod.website-files.com/6333c43995273d509e9a2a16/64f5a32eb3bd2af3ca901ea8_avatar-06.avif",
    linkedin: "https://www.linkedin.com/in/romain-tordo-a47205a/",
  },
  {
    text: "We were super happy to work with Webestica. They were fast, responsive and helpful and in general the collaboration was very smooth. We can warmly recommend them to website projects.",
    author: "Mika Matikainen",
    role: "Creative Director & Co-founder at Paloceras",
    avatar: "https://cdn.prod.website-files.com/6333c43995273d509e9a2a16/6476da647531cb1331959ecb_mika-matikainen.avif",
    linkedin: "https://www.linkedin.com/in/mikamatikainen/",
  },
  {
    text: "I had the pleasure of working with the Webestica team to create my website, and I couldn't be more satisfied. From the start, their responsiveness was outstanding—every question or need was met with a quick and precise reply. What truly sets Webestica apart is their ability to listen and understand exactly what I was looking for.\n\nI've worked with several agencies in the past, but none have reached the level of excellence that Webestica offers.",
    author: "Valentino Soubra",
    role: "CEO, Tip & Tap",
    avatar: "https://cdn.prod.website-files.com/6333c43995273d509e9a2a16/66d0002c60efae0cc7442b66_avatar-08.avif",
    linkedin: "https://www.linkedin.com/in/valentino-soubra-9330301ab/",
  },
  {
    text: "I've worked with Webestica on my brand's website - they were very efficient, available, and very qualified. Great to collaborate with and will definitely work with them again on updates/new projects. Overall a very good experience, and the final result is exactly what we expected.",
    author: "Alexis Perron-Corriveau",
    role: "Design Director, Co-founder at Paloceras",
    avatar: "https://cdn.prod.website-files.com/6333c43995273d509e9a2a16/6476e2d653dc2bc843768c13_alexis-perron.avif",
    linkedin: "https://www.linkedin.com/in/romain-tordo-a47205a/",
  },
  {
    text: "Salim was a pleasure to work with. He communicated exceptionally well, delivered the site in half the time (despite requesting it over the weekend), and was willing to accommodate all changes and feedback. 10/10 experience.",
    author: "Keagan Stokoe",
    role: "Head of Data at Isizwe",
    avatar: "https://cdn.prod.website-files.com/6333c43995273d509e9a2a16/6476d584d408147e133d0b6d_Keagan.avif",
    linkedin: "https://www.linkedin.com/in/keagan-stokoe/",
  },
  {
    text: "Working with Salim was a great experience. He was such a delight to work with. He helped us with our website design and the whole transfer process, and honestly, it all went so smoothly thanks to him. Highly recommend!",
    author: "Natasha Kalathiveetil",
    role: "Marketing Specialist at Impact Apprentices Pty Ltd",
    avatar: "https://cdn.prod.website-files.com/6333c43995273d509e9a2a16/68bed20ab373699aa0ba2c5b_avatar-10.jpg",
    linkedin: "",
  },
];

export const TestimonialsSection = () => {
  return (
    <section className="py-20 relative">
      <div className="absolute inset-0 gradient-purple-pink opacity-5 blur-3xl"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Why clients love us
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              className="p-8 bg-card border-border hover:border-primary/50 transition-all duration-300 flex flex-col"
            >
              <Quote className="w-8 h-8 text-primary mb-4" />
              
              <p className="text-muted-foreground mb-6 flex-grow whitespace-pre-line">
                {testimonial.text}
              </p>

              <div className="flex items-center gap-3 mt-auto">
                <img
                  src={testimonial.avatar}
                  alt={testimonial.author}
                  className="w-12 h-12 rounded-full"
                />
                <div>
                  {testimonial.linkedin ? (
                    <a
                      href={testimonial.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold hover:text-primary transition-colors"
                    >
                      {testimonial.author}
                    </a>
                  ) : (
                    <p className="font-semibold">{testimonial.author}</p>
                  )}
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
