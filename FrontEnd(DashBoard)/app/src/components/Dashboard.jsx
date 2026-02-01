import "./Dashboard.css";

function Dashboard() {
  const recentPosts = [
    { 
      id: 1,
      title: "Getting Started with React Hooks", 
      author: "Sarah Mitchell",
      views: 1245, 
      comments: 32,
      status: "Published",
      category: "React",
      content: "React Hooks have revolutionized the way developers write components. Learn how to use useState, useEffect, and custom hooks to manage state and side effects in functional components. This comprehensive guide covers best practices, common patterns, and advanced techniques for mastering React Hooks in your projects.",
      summary: "Master React Hooks with this complete guide covering useState, useEffect, and custom hooks for modern React development.",
      date: "January 20, 2026"
    },
    { 
      id: 2,
      title: "Web Design Trends in 2026", 
      author: "John Davis",
      views: 982, 
      comments: 28,
      status: "Published",
      category: "Design",
      content: "Stay ahead of the curve with the latest web design trends shaping the digital landscape in 2026. From minimalist aesthetics to interactive animations, dark mode adoption, and responsive design principles, discover what's trending and how to implement these trends in your projects. Explore real-world examples and case studies.",
      summary: "Explore the hottest web design trends of 2026 including minimalism, animations, and dark mode.",
      date: "January 19, 2026"
    },
    { 
      id: 3,
      title: "JavaScript ES2025 Features", 
      author: "Emma Wilson",
      views: 756, 
      comments: 19,
      status: "Draft",
      category: "JavaScript",
      content: "JavaScript continues to evolve with powerful new features in ES2025. This article explores the latest additions to the JavaScript specification, including enhanced syntax, new built-in methods, and performance improvements. Learn how these features can help you write cleaner, more efficient code and discover practical examples of each new feature.",
      summary: "Discover the powerful new ES2025 features and how to leverage them in your JavaScript applications.",
      date: "January 18, 2026"
    },
    { 
      id: 4,
      title: "CSS Grid vs Flexbox", 
      author: "Alex Chen",
      views: 654, 
      comments: 15,
      status: "Published",
      category: "CSS",
      content: "Understanding the differences between CSS Grid and Flexbox is crucial for modern web layout. This detailed comparison explores when to use each method, their strengths and weaknesses, and how to combine them for optimal results. Includes practical examples, code snippets, and real-world use cases for both layout systems.",
      summary: "Compare CSS Grid and Flexbox to understand which layout method suits your design needs best.",
      date: "January 17, 2026"
    },
    { 
      id: 5,
      title: "Advanced Node.js Techniques", 
      author: "Sarah Mitchell",
      views: 1523, 
      comments: 45,
      status: "Published",
      category: "Node.js",
      content: "Take your Node.js skills to the next level with advanced techniques and best practices. Learn about asynchronous programming patterns, stream handling, clustering, and performance optimization. This comprehensive guide covers error handling strategies, memory management, and building scalable applications with Node.js.",
      summary: "Master advanced Node.js techniques for building high-performance server-side applications.",
      date: "January 16, 2026"
    },
    { 
      id: 6,
      title: "Mastering TypeScript", 
      author: "John Davis",
      views: 892, 
      comments: 38,
      status: "Published",
      category: "TypeScript",
      content: "TypeScript brings type safety to JavaScript, catching errors before runtime. This comprehensive guide covers type annotations, interfaces, generics, and advanced type system features. Learn how to leverage TypeScript to write more maintainable and robust code, explore best practices, and see how to integrate TypeScript into your existing projects.",
      summary: "Learn TypeScript to write type-safe, maintainable JavaScript applications with enhanced developer experience.",
      date: "January 15, 2026"
    },
    { 
      id: 7,
      title: "Vue 3 Composition API", 
      author: "Emma Wilson",
      views: 745, 
      comments: 22,
      status: "Published",
      category: "Vue",
      content: "Vue 3's Composition API offers a flexible way to organize and reuse component logic. This detailed tutorial explores how to use composition functions, lifecycle hooks, and reactive references. Learn the differences between the Options API and Composition API, and discover how to structure your Vue applications for maximum maintainability.",
      summary: "Explore Vue 3's Composition API for building flexible, reusable component logic.",
      date: "January 14, 2026"
    },
    { 
      id: 8,
      title: "REST vs GraphQL", 
      author: "Alex Chen",
      views: 1089, 
      comments: 41,
      status: "Published",
      category: "API",
      content: "Understand the differences between REST and GraphQL APIs and choose the right approach for your project. This comparison covers query flexibility, overfetching, underfetching, and real-world performance considerations. Learn when to use each approach, see practical examples, and explore hybrid strategies that combine both paradigms.",
      summary: "Compare REST and GraphQL APIs to determine the best approach for your project architecture.",
      date: "January 13, 2026"
    },
    { 
      id: 9,
      title: "Database Optimization Tips", 
      author: "Sarah Mitchell",
      views: 567, 
      comments: 18,
      status: "Draft",
      category: "Database",
      content: "Database performance is critical to application success. Learn essential optimization techniques including indexing strategies, query optimization, caching patterns, and normalization best practices. This guide covers common performance bottlenecks, monitoring tools, and practical solutions for improving database efficiency.",
      summary: "Optimize your database performance with indexing, query optimization, and caching strategies.",
      date: "January 12, 2026"
    },
    { 
      id: 10,
      title: "Docker for Beginners", 
      author: "John Davis",
      views: 1342, 
      comments: 52,
      status: "Published",
      category: "DevOps",
      content: "Docker simplifies application deployment and management through containerization. This beginner-friendly guide covers Docker basics, image creation, container management, and Docker Compose. Learn how to containerize your applications, manage dependencies, and deploy consistently across different environments.",
      summary: "Learn Docker containerization to simplify deployment and ensure consistency across environments.",
      date: "January 11, 2026"
    },
    { 
      id: 11,
      title: "Python Django Complete Guide", 
      author: "Emma Wilson",
      views: 923, 
      comments: 35,
      status: "Published",
      category: "Python",
      content: "Django is a powerful web framework for building scalable applications with Python. This complete guide covers models, views, templates, and the Django ORM. Learn about authentication, database migrations, testing, and deployment. Explore best practices for building secure, maintainable Django applications.",
      summary: "Build robust web applications with Django, covering models, views, templates, and deployment.",
      date: "January 10, 2026"
    },
    { 
      id: 12,
      title: "Mobile App Development with React Native", 
      author: "Alex Chen",
      views: 1156, 
      comments: 43,
      status: "Published",
      category: "React Native",
      content: "React Native enables developers to build native mobile applications using JavaScript. This guide covers component development, navigation, state management, and platform-specific considerations. Learn how to share code between iOS and Android, integrate native modules, and optimize performance.",
      summary: "Create native iOS and Android apps using React Native and JavaScript.",
      date: "January 09, 2026"
    },
    { 
      id: 13,
      title: "Blockchain Basics Explained", 
      author: "Sarah Mitchell",
      views: 678, 
      comments: 27,
      status: "Published",
      category: "Blockchain",
      content: "Blockchain technology is transforming multiple industries. This comprehensive introduction covers distributed ledgers, smart contracts, consensus mechanisms, and cryptography fundamentals. Learn how blockchain works, explore use cases beyond cryptocurrency, and understand the implications for various business sectors.",
      summary: "Understand blockchain technology, smart contracts, and their applications beyond cryptocurrency.",
      date: "January 08, 2026"
    },
    { 
      id: 14,
      title: "Machine Learning with Python", 
      author: "John Davis",
      views: 1456, 
      comments: 58,
      status: "Published",
      category: "ML",
      content: "Machine Learning is revolutionizing how we build intelligent applications. This guide covers supervised and unsupervised learning, neural networks, and popular libraries like TensorFlow and scikit-learn. Learn the fundamentals, explore practical examples, and understand how to build and deploy machine learning models.",
      summary: "Get started with machine learning using Python libraries and build intelligent applications.",
      date: "January 07, 2026"
    },
    { 
      id: 15,
      title: "AWS Cloud Services Guide", 
      author: "Emma Wilson",
      views: 834, 
      comments: 31,
      status: "Draft",
      category: "Cloud",
      content: "Amazon Web Services (AWS) provides comprehensive cloud solutions for modern applications. This guide covers essential AWS services including EC2, S3, Lambda, and RDS. Learn cloud architecture patterns, scaling strategies, security best practices, and cost optimization techniques for AWS deployments.",
      summary: "Navigate AWS cloud services and build scalable, secure applications in the cloud.",
      date: "January 06, 2026"
    },
    { 
      id: 16,
      title: "Cybersecurity Best Practices", 
      author: "Alex Chen",
      views: 945, 
      comments: 40,
      status: "Published",
      category: "Security",
      content: "Security is paramount in modern application development. This detailed guide covers authentication, authorization, encryption, and common vulnerabilities. Learn about OWASP top 10 vulnerabilities, secure coding practices, and how to implement comprehensive security measures in your applications.",
      summary: "Implement robust security measures to protect your applications and user data.",
      date: "January 05, 2026"
    },
    { 
      id: 17,
      title: "Testing Strategies for Web Apps", 
      author: "Sarah Mitchell",
      views: 712, 
      comments: 24,
      status: "Published",
      category: "Testing",
      content: "Comprehensive testing ensures application quality and reliability. This guide covers unit testing, integration testing, end-to-end testing, and test automation. Learn testing frameworks, best practices for test organization, and how to achieve optimal code coverage for robust web applications.",
      summary: "Master testing strategies to ensure quality and reliability in your web applications.",
      date: "January 04, 2026"
    },
    { 
      id: 18,
      title: "Microservices Architecture", 
      author: "John Davis",
      views: 1267, 
      comments: 48,
      status: "Published",
      category: "Architecture",
      content: "Microservices architecture enables building scalable, maintainable applications. This comprehensive guide covers service decomposition, communication patterns, and deployment strategies. Learn about API gateways, service discovery, and how to handle distributed system challenges.",
      summary: "Design and implement microservices architecture for scalable application development.",
      date: "January 03, 2026"
    },
    { 
      id: 19,
      title: "Performance Optimization Techniques", 
      author: "Emma Wilson",
      views: 856, 
      comments: 33,
      status: "Published",
      category: "Performance",
      content: "Application performance directly impacts user experience and conversion rates. This guide covers caching strategies, lazy loading, code splitting, and network optimization. Learn profiling tools, performance metrics, and practical techniques for optimizing both client-side and server-side performance.",
      summary: "Optimize application performance with caching, lazy loading, and advanced profiling techniques.",
      date: "January 02, 2026"
    },
    { 
      id: 20,
      title: "Progressive Web Apps Development", 
      author: "Alex Chen",
      views: 723, 
      comments: 26,
      status: "Published",
      category: "PWA",
      content: "Progressive Web Apps combine the best of web and mobile applications. This guide covers service workers, offline functionality, and app installation. Learn how to build PWAs that work seamlessly across devices, provide offline access, and deliver native app-like experiences.",
      summary: "Build Progressive Web Apps with offline support and native-like mobile experiences.",
      date: "January 01, 2026"
    },
    { 
      id: 21,
      title: "Artificial Intelligence in Web", 
      author: "Sarah Mitchell",
      views: 1134, 
      comments: 44,
      status: "Draft",
      category: "AI",
      content: "Artificial Intelligence is reshaping web development possibilities. This comprehensive guide covers AI implementations in web applications, natural language processing, and computer vision. Learn about AI libraries, APIs, and how to integrate intelligent features into your web projects.",
      summary: "Integrate AI capabilities into web applications with intelligent features and automation.",
      date: "December 31, 2025"
    },
    { 
      id: 22,
      title: "GraphQL Advanced Patterns", 
      author: "John Davis",
      views: 891, 
      comments: 37,
      status: "Published",
      category: "GraphQL",
      content: "Master advanced GraphQL concepts for building sophisticated APIs. This guide covers custom directives, schema composition, query optimization, and error handling strategies. Learn how to design efficient GraphQL schemas, implement real-time subscriptions, and handle complex data relationships.",
      summary: "Learn advanced GraphQL patterns for building efficient and scalable APIs.",
      date: "December 30, 2025"
    },
  ];

  return (
    <div className="dashboard-container">
      {/* Header */}
      <div className="dashboard-header mb-5">
        <div>
          <h1 className="dashboard-title">
            <i className="fas fa-rocket me-3"></i>BlogVerse
          </h1>
        </div>
        <div className="dashboard-date">
          <i className="fas fa-calendar-alt me-2"></i>
          {new Date().toLocaleDateString("en-US", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </div>
      </div>

      {/* All Blog Posts Section */}
      <div className="posts-cards-grid">
        {recentPosts.map((post, i) => (
          <div className="post-card-detailed" key={i}>
            <div className="post-card-header">
              <div className="post-meta">
                <span className="post-number">{post.id}</span>
                <span className={`category-badge category-${post.category.toLowerCase().replace(/\s/g, '-')}`}>
                  {post.category}
                </span>
              </div>
              <span className={`status-badge-small status-${post.status.toLowerCase()}`}>
                {post.status}
              </span>
            </div>
            
            <h3 className="post-card-title">{post.title}</h3>
            
            <div className="post-meta-info">
              <div className="meta-item">
                <i className="fas fa-user-circle"></i>
                <span>{post.author}</span>
              </div>
              <div className="meta-item">
                <i className="fas fa-calendar"></i>
                <span>{post.date}</span>
              </div>
            </div>

            <p className="post-summary">{post.summary}</p>
            
            <p className="post-content">{post.content}</p>
            
            <div className="post-footer">
              <div className="post-stats">
                <div className="post-stat">
                  <i className="fas fa-eye"></i>
                  <span>{post.views} Views</span>
                </div>
                <div className="post-stat">
                  <i className="fas fa-comment"></i>
                  <span>{post.comments} Comments</span>
                </div>
              </div>
              <button className="btn-read-more">
                <i className="fas fa-arrow-right me-2"></i>Read More
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Dashboard;
