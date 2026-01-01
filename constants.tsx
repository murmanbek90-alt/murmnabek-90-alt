
import { PortfolioData } from './types';

export const DEFAULT_PORTFOLIO: PortfolioData = {
  name: "Мурманбек Карасартов",
  contact: {
    email: "murmanbek90@gmail.com",
    github: "github.com/murmanbek-k",
    linkedin: "linkedin.com/in/murmanbek-k",
    instagram: "rafaell_corleone",
    telegram: "https://t.me/+996507071191",
    whatsapp: "https://wa.me/996507071191",
    phone: "+996 507 071 191"
  },
  languages: {
    ru: {
      role: "Full Stack Разработчик & Предприниматель",
      about: "Мне 34 года. Я родился в Мурманске, Россия. Окончил школу в Бишкеке с отличием. Я успешно закончил университет по специальности IT-программирование, что дало мне глубокую теоретическую базу для моей текущей работы. Получил профессиональное образование повара и массажиста. Совмещал работу в ресторанном бизнесе с учебой. Уже 13 лет я серьезно занимаюсь бодифитнесом. Помимо разработки, я развиваю собственный бизнес по поставке мяса «Рафаель Вианди» в сегмент HoReCa, внедряя там современные IT-решения для автоматизации.",
      experience: [
        { 
          company: "Рафаель Вианди (Rafael Viandi)", 
          role: "Основатель / Руководитель", 
          period: "2023 - Наст. время", 
          description: "Запуск и управление сервисом оптовых поставок свежего мяса для ресторанов и кафе. Автоматизация заказов и оптимизация логистических цепочек." 
        },
        { 
          company: "IT & Software Development", 
          role: "Full Stack Разработчик", 
          period: "2021 - Наст. время", 
          description: "Проектирование и разработка веб-интерфейсов, работа с базами данных и облачными решениями." 
        },
        { 
          company: "Ресторанный бизнес", 
          role: "Менеджер / Шеф-повар", 
          period: "2015 - 2021", 
          description: "Управление операционными процессами и развитие клиентоориентированности в индустрии гостеприимства." 
        }
      ],
      education: [
        { 
          school: "Университет", 
          degree: "Высшее образование (IT-программирование)", 
          period: "Диплом получен", 
          description: "Специализация на разработке программного обеспечения и алгоритмах. Совмещение учебы с практическим применением навыков в бизнесе." 
        },
        { 
          school: "Профессиональное училище", 
          degree: "Повар, Массажист", 
          period: "Проф. образование", 
          description: "Освоение прикладных навыков, требующих точности и дисциплины." 
        }
      ],
      projects: [
        { id: "meat-delivery", title: "Рафаель Вианди B2B", description: "Специализированный сервис поставки премиального мяса для HoReCa (рестораны, кафе) с интегрированной системой учета.", image: "https://images.unsplash.com/photo-1544022613-e87ca75a784a?auto=format&fit=crop&q=80&w=800", tags: ["B2B", "HoReCa", "Logistics"], link: "#" },
        { id: "1", title: "AI Нейро-панель", description: "Инструмент визуализации данных с использованием нейросетей для анализа в реальном времени.", image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800", tags: ["React", "D3.js", "AI"], link: "#" },
        { id: "2", title: "Smart City IoT", description: "Система мониторинга городской инфраструктуры и управления трафиком.", image: "https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?auto=format&fit=crop&q=80&w=800", tags: ["Node.js", "MQTT", "React"], link: "#" }
      ],
      ui: {
        about: "Обо мне", projects: "Проекты", skills: "Навыки", experience: "Опыт", education: "Образование", contact: "Контакты",
        hireMe: "Нанять меня", viewProjects: "Смотреть проекты", letsTalk: "Связаться",
        yearsExp: "Лет в IT", projectsDelivered: "Проектов создано", basedIn: "Локация",
        workShowcase: "Портфолио", selectedProjects: "Избранные проекты", viewAll: "Все проекты",
        skillMatrix: "Матрица навыков", skillDesc: "Мои компетенции в IT, бизнесе (HoReCa) и спорте.",
        careerJourney: "Карьерный путь", readyToStart: "Готовы начать проект?",
        contactDesc: "Я всегда открыт для обсуждения новых идей и амбициозных проектов.",
        sendEmail: "Написать письмо", aiGreeting: "Привет! Я ИИ-помощник Мурманбека. Спросите меня о компании «Рафаель Вианди», его IT-навыках или спорте!",
        aiPlaceholder: "Спросите о Рафаель Вианди, IT или спорте..."
      }
    },
    ky: {
      role: "Full Stack Иштеп чыгуучу & Ишкер",
      about: "Мен 34 жаштамын. Россиянын Мурманск шаарында төрөлгөм. Бишкекте мектепти артыкчылык менен аяктап, олимпиадалардын активдүү катышуучусу болгом. Университетти айти программалоо адистиги боюнча аяктагам. Ошондой эле повар жана массажист боюнча кесиптик билимим бар. 13 жылдан бери бодифитнес менен алектенем. «Рафаель Вианди» аттуу ресторандар үчүн эт жеткирүү бизнесимди ийгиликтүү өнүктүрүп жатам.",
      experience: [
        { 
          company: "Рафаель Вианди (HoReCa)", 
          role: "Негиздөөчү / Жетекчи", 
          period: "2023 - азыркы учур", 
          description: "Ресторандар жана кафелер үчүн жаңы эт жеткирүү кызматын баштоо. Логистиканы оптималдаштыруу." 
        },
        { 
          company: "IT & Программалоо", 
          role: "Full Stack Иштеп чыгуучу", 
          period: "2021 - азыркы учур", 
          description: "Веб-интерфейстерди иштеп чыгуу жана маалымат базалары менен иштөө." 
        }
      ],
      education: [
        { 
          school: "Университет", 
          degree: "Жогорку билим (IT программалоо)", 
          period: "Диплом бар", 
          description: "Программалык камсыздоону иштеп чыгуу жана алгоритмдерди үйрөнүү." 
        }
      ],
      projects: [
        { id: "meat-delivery", title: "Рафаель Вианди HoReCa", description: "Ресторандар жана кафелер үчүн эт жеткирүү платформасы.", image: "https://images.unsplash.com/photo-1544022613-e87ca75a784a?auto=format&fit=crop&q=80&w=800", tags: ["Бизнес", "HoReCa"], link: "#" },
        { id: "1", title: "AI Нейро-панели", description: "Нейрондук тармактарды колдонуу менен маалыматтарды визуалдаштыруу куралы.", image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800", tags: ["React", "D3.js"], link: "#" }
      ],
      ui: {
        about: "Мен жөнүндө", projects: "Проекттер", skills: "Көндүмдөр", experience: "Таржымал", education: "Билим алуу", contact: "Байланыш",
        hireMe: "Мени жалдоо", viewProjects: "Проекттерди көрүү", letsTalk: "Байланышуу",
        yearsExp: "IT тажрыйбасы", projectsDelivered: "Бүткөн проекттер", basedIn: "Жайгашкан жери",
        workShowcase: "Портфолио", selectedProjects: "Тандалган проекттер", viewAll: "Баардык проекттер",
        skillMatrix: "Көндүмдөр матрицасы", skillDesc: "IT, бизнес жана спорттогу менин жетишкендиктерим.",
        careerJourney: "Карьералык жол", readyToStart: "Проектти баштоого даярсызбы?",
        contactDesc: "Мен ар дайым жаңы идеяларды жана амбициялуу проекттерди талкуулоого даярмын.",
        sendEmail: "Кат жазуу", aiGreeting: "Салам! Мен Мурманбектин ИИ-жардамчысымын. Анын «Рафаель Вианди» бизнеси же IT билими жөнүндө сураңыз!",
        aiPlaceholder: "Рафаель Вианди же IT жөнүндө сураңыз..."
      }
    },
    en: {
      role: "Full Stack Developer & Entrepreneur",
      about: "I am 34 years old. Born in Murmansk, Russia. I successfully graduated from university with a degree in IT Programming. Alongside my 13-year fitness journey, I run a B2B meat delivery business called «Rafael Viandi», serving top-tier restaurants and cafes by integrating advanced IT solutions into the logistics chain.",
      experience: [
        { 
          company: "Rafael Viandi (B2B)", 
          role: "Founder & CEO", 
          period: "2023 - Present", 
          description: "Managing wholesale meat distribution for restaurants and cafes. Implementing digital logistics tracking." 
        },
        { 
          company: "IT & Software Development", 
          role: "Full Stack Developer", 
          period: "2021 - Present", 
          description: "Designing and maintaining web applications using modern stacks." 
        }
      ],
      education: [
        { 
          school: "University", 
          degree: "Higher Education in IT Programming", 
          period: "Degree Awarded", 
          description: "Focused on software engineering, data structures, and algorithmic logic." 
        }
      ],
      projects: [
        { id: "meat-delivery", title: "Rafael Viandi HoReCa", description: "A high-efficiency meat delivery platform for the restaurant industry.", image: "https://images.unsplash.com/photo-1544022613-e87ca75a784a?auto=format&fit=crop&q=80&w=800", tags: ["B2B", "Operations", "Rafael Viandi"], link: "#" },
        { id: "1", title: "AI Neural Dashboard", description: "Data visualization tool using neural networks.", image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800", tags: ["React", "AI"], link: "#" }
      ],
      ui: {
        about: "About", projects: "Projects", skills: "Skills", experience: "Experience", education: "Education", contact: "Contact",
        hireMe: "Hire Me", viewProjects: "View Projects", letsTalk: "Let's Talk",
        yearsExp: "Years in IT", projectsDelivered: "Projects Delivered", basedIn: "Based In",
        workShowcase: "Work Showcase", selectedProjects: "Selected Projects", viewAll: "View All Projects",
        skillMatrix: "Skill Matrix", skillDesc: "My expertise across IT, B2B logistics with Rafael Viandi, and physical discipline.",
        careerJourney: "Career Journey", readyToStart: "Ready to start a project?",
        contactDesc: "I'm always open to discussing new projects and creative ideas.",
        sendEmail: "Send an Email", aiGreeting: "Hello! I'm Murmanbek's AI Assistant. Ask me about his IT degree or his «Rafael Viandi» business!",
        aiPlaceholder: "Ask about Rafael Viandi or IT career..."
      }
    }
  }
};

export const SKILLS_DATA = [
  { subject: 'React', A: 130, fullMark: 150 },
  { subject: 'Node.js', A: 120, fullMark: 150 },
  { subject: 'IT Theory', A: 140, fullMark: 150 },
  { subject: 'Discipline', A: 150, fullMark: 150 },
  { subject: 'Rafael Viandi', A: 145, fullMark: 150 },
  { subject: 'Precision', A: 135, fullMark: 150 },
];
