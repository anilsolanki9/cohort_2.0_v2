const users = [
  {
    fullName: "Sophia Williams",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&auto=format&fit=crop",
    profession: "UI/UX Designer",
    description: "Passionate designer crafting beautiful, intuitive digital experiences with a focus on simplicity and usability.",
    tags: ["UI Design", "Figma", "Prototyping", "Creativity"],
  },
  {
    fullName: "James Anderson",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600&auto=format&fit=crop",
    profession: "Frontend Developer",
    description: "Building interactive and responsive web experiences using modern technologies and clean, maintainable code.",
    tags: ["JavaScript", "React", "CSS", "Web Development"],
  },
  {
    fullName: "Olivia Martinez",
    image: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=600&auto=format&fit=crop",
    profession: "Digital Marketer",
    description: "Helping brands grow their online presence through creative campaigns, audience research, and data-driven strategies.",
    tags: ["SEO", "Marketing", "Content", "Analytics"],
  },
  {
    fullName: "Ethan Carter",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=600&auto=format&fit=crop",
    profession: "Product Photographer",
    description: "Capturing products through compelling visuals, creative lighting, and storytelling that makes brands stand out.",
    tags: ["Photography", "Editing", "Lighting", "Visual Arts"],
  },
  {
    fullName: "Isabella Brown",
    image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=600&auto=format&fit=crop",
    profession: "Content Creator",
    description: "Creating engaging digital content around lifestyle, technology, and personal growth to inspire online communities.",
    tags: ["Content Creation", "Lifestyle", "Social Media", "Storytelling"],
  },
];

// JSON Placeholder
// Lorem Ipsum
let main = document.querySelector("main");

let clutter = "";
users.forEach((user) => {
  clutter += `<div class="card">
        <img src="${user.image}" alt="" />
        <h2>${user.fullName}</h2>
        <h3>${user.profession}</h3>
        <p>${user.description}</p>
        <div class="tags">
          <span>${user.tags[0]}</span>
          <span>${user.tags[1]}</span>
          <span>${user.tags[2]}</span>
          <span>${user.tags[3]}</span>
        </div>
      </div>`;
});

main.innerHTML = clutter;
