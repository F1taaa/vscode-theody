import type { FileItem } from "@/types/portfolio"

export const portfolioData: FileItem[] = [
  {
    id: "projects",
    name: "Projects",
    type: "folder",
    icon: "FolderOpen",
    path: "projects",
    children: [
      {
        id: "Floreria",
        name: "floreria.tsx",
        type: "file",
        icon: "Store", // Changed from "ShoppingCart" to "Store" for flower shop
        language: "PHP",
        path: "projects/Floreria.tsx",
        content: {
          type: "project",
          title: "Floreria Flowershop",
          description:
            "A centralized admin dashboard designed for a flower shop to efficiently manage inventory, customer orders, and daily operations. ",
          image: "/images/floreriaicon.png",
          gallery: [
            "/images/floress1.png",
            "/images/floress2.png",
            "/images/floress3.png",
           
          ],
          techStack: ["Php", "Sql", "Tailwind CSS", "Javascript"],
          github: "https://github.com/theodorebayalas/ecommerce-app",
          features: [
          "Admin login and secure authentication",
          "Inventory management for flower stocks and arrangements",
          "Order tracking and status updates",
          "Customer management with contact and order history",
          "Sales reports and analytics dashboard",
          "Responsive admin interface for desktop and tablet"
          ],
        
        },
      },
      {
        id: "SafeSync BTAO Reporting App",
        name: "Safesync.tsx",
        type: "file",
        icon: "Shield", // Changed from "CheckSquare" to "Shield" for safety/reporting app
        language: "typescript",
        path: "projects/SafeSync.tsx",
        content: {
          type: "project",
          title: "Safesync BTAO Reporting App",
          description:
            "A mobile application designed to assist BTAO officers in efficiently reporting, monitoring, and responding to road incidents in real time.",
          image: "/images/safesync.png",
          gallery: ["/images/safesync2.png", "/images/safesync1.png", "/images/safesync3.png", "/images/safesync4.png"],
          techStack: ["Flutter", "Php", "Sql"],
          github: "https://github.com/theodorebayalas/task-manager",
          features: [
            "Real-time collaboration",
            "Drag and drop task management",
            "Team workspaces",
            "Push notifications",
            "Cross-platform mobile app",
          ],
         
        },
      },
      {
        id: "VipersGym",
        name: "Vipers.tsx",
        type: "file",
        icon: "Dumbbell", // Changed from "dumbbell" to "Dumbbell" (proper case)
        language: "typescript",
        path: "projects/vipersgym.tsx",
        content: {
          type: "project",
          title: "Vipers Gym",
          description:
            "A clean, responsive user interface built for the Vipers Gym, featuring intuitive layouts for membership management, class schedules, and user navigation",
          image: "/images/vipers.jpg",
          gallery: ["/images/vipers1.png", "/images/vipers2.png","/images/vipers3.png","/images/vipers4.png","/images/vipers5.png"],
          techStack: ["HTML", "CSS", "JavaScript"],
          liveDemo: "https://vipers-web.vercel.app/ ",
          github: "github.com/F1taaa/VipersWeb",
          features: [
            "Responsive Design",
            "Trainer Profiles UI ",
            "Call-to-Action Sections",
          ],

        },
      },
           {
        id: "Gateway Dormitory",
        name: "GatewayDorm.tsx",
        type: "file",
        icon: "Building", // Changed from "house" to "Building" for dormitory
        language: "typescript",
        path: "projects/gateway.tsx",
        content: {
          type: "project",
          title: "Gateway Dormitory",
          description:
            "An easy-to-use system for managing the dormitory, responsive on web, mobile, and desktop. It helps admins monitor room occupancy, handle billing and payments, manage resident details, and track maintenance requests in one place.",
          image: "/images/gatewaylogo.jpg",
          gallery: ["/images/gateway.png", "/images/gateway1.png","/images/gateway2.png","/images/gateway3.png","/images/gateway4.png"],
          techStack: ["Next.js", "Node.js", "Mysql"],
          github: "github.com/F1taaa/gatewaydormitorymain",
          features: [
            "Real-Time Occupancy Monitoring",
            "Maintenance Request Overview ",
            "Resident Management System",
            "Billing and Payment Tracking"
          ],

        },
      },
        {
        id: "Cafe Eight",
        name: "Cafe Eight.tsx",
        type: "file",
        icon: "Coffee", // Changed from "house" to "Coffee" for cafe
        language: "typescript",
        path: "projects/Cafe-Eight.tsx",
        content: {
          type: "project",
          title: "CafeEight",
          description:
            "A mobile point of sale system built with Java and SQLite for Cafe Eight.",
          image: "/images/cafelogo.jpg",
          gallery: ["/images/cafe.png", "/images/cafe1.png","/images/cafe2.png","/images/cafe3.png","/images/cafe4.png"],
          techStack: ["Java", "SQLite"], // Fixed tech stack to match description
          github: "github.com/F1taaa/Cafe-Eight",
          features: [
            "Order Management",
            "Transaction Reports",
            "Sales Reporting"
          ],

        },
      },
    ],
  },
  {
    id: "about",
    name: "About",
    type: "folder",
    icon: "User",
    path: "about",
    children: [
      {
        id: "personal-info",
        name: "personal-info.json",
        type: "file",
        icon: "FileText",
        language: "json",
        path: "about/personal-info.json",
        content: {
          type: "about",
          name: "Theodore Bayalas",
          title: "Developer | Tech Support",
          location: "Bacolod City, Neg. Occ.",
          email: "theodore.bayalas@gmail.com",
          phone: "+639776546186",
          image: "/placeholder.svg?height=300&width=300",
          bio: "I'm a developer with a background in mobile and web development, knowledgeable in using PHP, Next.js, and Flutter. I've worked on different projects that helped me improve my skills and explore new technologies. I enjoy learning new things and working with others. I'm always looking for ways to grow and do meaningful work in a professional setting.",
          stats: {
            experience: "2+",
            projects: "10+",
            clients: "10+",
            technologies: "5+",
          },
          interests: ["Web Development", "Mobile App Development", "Gaming", "Fitness"],
          education: {
            degree: "Bachelor of Science in Information Technology",
            school: "University of St. Lasalle, Bacolod City",
            year: "2025",
          },
        },
      },
    ],
  },
  {
    id: "skills",
    name: "Skills",
    type: "folder",
    icon: "Settings",
    path: "skills",
    children: [
      {
        id: "technical-skills",
        name: "technical-skills.ts",
        type: "file",
        icon: "Zap",
        language: "typescript",
        path: "skills/technical-skills.ts",
        content: {
          type: "skills",
          categories: [
            {
              name: "Frontend",
              icon: "Palette",
              skills: [
                { name: "React", icon: "Component" },
                { name: "Next.js",  icon: "Triangle" },
                { name: "TypeScript",  icon: "FileCode" },
                { name: "Tailwind CSS", icon: "Paintbrush" },
                
              ],
            },
            {
              name: "Backend",
              icon: "Server",
              skills: [
                { name: "Node.js",icon: "Hexagon" },
                { name: "Python",  icon: "Code" },
                { name: "PHP",  icon: "Code" },
                { name: "MongoDB",  icon: "Leaf" },
                { name: "MySQL",  icon: "Database" },
              ],
            },
            {
              name: "Mobile",
              icon: "Smartphone",
              skills: [
                { name: "Flutter", icon: "Layers3" },               
              ],
            },
            {
          name: "Technical Support",
          icon: "Headphones",   
         skills: [
          { name: "Troubleshooting",      icon: "Settings" },
          { name: "Networking",  icon: "Monitor" },
          { name: "Remote Assistance",     icon: "Smartphone" },
          { name: "Hardware Maintenance",  icon: "Wrench" },
         ],
      },

          ],
        },
      },
    ],
  },
  {
    id: "experience",
    name: "Experience",
    type: "folder",
    icon: "Briefcase",
    path: "experience",
    children: [
      {
        id: "work-history",
        name: "work-history.ts",
        type: "file",
        icon: "TrendingUp",
        language: "typescript",
        path: "experience/work-history.ts",
        content: {
          type: "experience",
          positions: [
            {
              title: "Systems Support Specialist ",
              company: "FGC+",
              location: "Bacolod, Neg. Occ.",
              period: "January 2025 - April 2025",
              companyImage: "/images/fgc.png",
              description: "Provided technical support and assistance to staff, maintaining IT infrastructure, and troubleshooting hardware and software issues.",
              achievements: [
                "Technical Support",
                "Troubleshooting",
                "IT Infrastructure Maintenance",
                "Network Configuration",
                "Hardware and Software Installation",
              ],
          
            },
            {
              title: "Freelance Developer",
              company: "Self Employed",
              location: "Remote",
              period: "2024 - Present",
              companyImage: "/images/vault_boy.webp",
              description: "Developing custom web and mobile applications for various clients, focusing on responsive design and modern web technologies.",
              achievements: [
                "React",
                "Php",
                "Sql",
                "Next.js",
                "Flutter",
              ],
         
            },
            {
              title: "Virtual Assistant",
              company: "Woflow",
              location: "Remote",
              period: "Apr 2021 - Sep 2021",
              companyImage: "/images/woflow.png",
              description: "Processed and validated data for various clients, ensuring accuracy and completeness of information in the database.",
              achievements: [
                "Data Entry",
                "Quality Assurance",
                "Data Validation",
            
              ],
             
            },
          ],
        },
      },
    ],
  },
  {
    id: "contact",
    name: "Contact",
    type: "folder",
    icon: "Mail",
    path: "contact",
    children: [
      {
        id: "contact-info",
        name: "contact-info.ts",
        type: "file",
        icon: "Phone",
        language: "typescript",
        path: "contact/contact-info.ts",
        content: {
          type: "contact",
          name: "Theodore Bayalas",
          title: "Full-Stack Developer",
          location: "San Francisco, CA",
          bio: "Let's connect and build something amazing together! I'm always excited to work on new projects and collaborate with talented individuals.",
          methods: [
            {
              type: "email",
              value: "theodore.bayalas@gmail.com",
              icon: "Mail",
              primary: true,
            },
            {
              type: "phone",
              value: "+639776546186",
              icon: "Phone",
              primary: false,
            },
            {
              type: "linkedin",
              value: "www.linkedin.com/in/theodore-bayalas-b343892b4",
              icon: "Linkedin",
              primary: false,
            },
            {
              type: "github",
              value: "github.com/F1taaa",
              icon: "Github",
              primary: false,
            },
           
          ],
          availability: "Available for freelance projects and full-time opportunities",
          timezone: "GMT+8",
          response_time: "Usually responds within 24 hours",
          stats: {
            response: "< 24h",
            availability: "Open",
            timezone: "GMT+8",
            projects: "Available",
          },
        },
      },
    ],
  },
]