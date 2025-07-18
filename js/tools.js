// Tools Data Management
// This file contains all the tools data and functions to manage them
// You can add your tools here by following the structure below

// Tool Structure:
// {
//     category: 'Category Name',
//     id: 'unique-tool-id',
//     name: 'Tool Name',
//     icon: 'fas fa-icon-name', // FontAwesome icon
//     description: 'Tool description',
//     link: 'https://tool-website.com',
//     rating: 4.5, // Rating out of 5
//     badge: 'Free', // 'Free', 'Premium', 'Freemium'
//     features: ['Feature 1', 'Feature 2', 'Feature 3'],
//     pricing: 'Free' or '$X.XX/month',
//     dateAdded: 'YYYY-MM-DD'
// }

// Sample Tools Data - Replace with your actual tools
const toolsData = [
    // Design Tools
    {
        category: 'Design',
        id: 'figma',
        name: 'Figma',
        icon: 'fas fa-pen-nib',
        description: 'Collaborative interface design tool with real-time collaboration features.',
        link: 'https://figma.com',
        rating: 4.8,
        badge: 'Freemium',
        features: ['UI Design', 'Prototyping', 'Collaboration', 'Design Systems'],
        pricing: 'Free - $12/month',
        dateAdded: '2024-01-01'
    },
    {
        category: 'Design',
        id: 'canva',
        name: 'Canva',
        icon: 'fas fa-palette',
        description: 'Easy-to-use graphic design platform for creating stunning visuals.',
        link: 'https://canva.com',
        rating: 4.6,
        badge: 'Freemium',
        features: ['Graphic Design', 'Templates', 'Social Media', 'Print Design'],
        pricing: 'Free - $14.99/month',
        dateAdded: '2024-01-02'
    },
    {
        category: 'Design',
        id: 'adobe-xd',
        name: 'Adobe XD',
        icon: 'fas fa-vector-square',
        description: 'Vector-based user experience design tool for web and mobile apps.',
        link: 'https://adobe.com/products/xd.html',
        rating: 4.4,
        badge: 'Premium',
        features: ['UX Design', 'Prototyping', 'Voice Prototyping', 'Collaboration'],
        pricing: '$9.99/month',
        dateAdded: '2024-01-03'
    },
    
    // Development Tools
    {
        category: 'Development',
        id: 'vscode',
        name: 'Visual Studio Code',
        icon: 'fas fa-code',
        description: 'Lightweight but powerful source code editor with IntelliSense and debugging.',
        link: 'https://code.visualstudio.com',
        rating: 4.9,
        badge: 'Free',
        features: ['Code Editor', 'Debugging', 'Extensions', 'Git Integration'],
        pricing: 'Free',
        dateAdded: '2024-01-04'
    },
    {
        category: 'Development',
        id: 'github',
        name: 'GitHub',
        icon: 'fab fa-github',
        description: 'Platform for version control and collaboration using Git.',
        link: 'https://github.com',
        rating: 4.7,
        badge: 'Freemium',
        features: ['Version Control', 'Collaboration', 'CI/CD', 'Issue Tracking'],
        pricing: 'Free - $4/month',
        dateAdded: '2024-01-05'
    },
    {
        category: 'Development',
        id: 'postman',
        name: 'Postman',
        icon: 'fas fa-satellite-dish',
        description: 'API development environment for building, testing, and documenting APIs.',
        link: 'https://postman.com',
        rating: 4.5,
        badge: 'Freemium',
        features: ['API Testing', 'Documentation', 'Monitoring', 'Collaboration'],
        pricing: 'Free - $12/month',
        dateAdded: '2024-01-06'
    },
    
    // Productivity Tools
    {
        category: 'Productivity',
        id: 'notion',
        name: 'Notion',
        icon: 'fas fa-sticky-note',
        description: 'All-in-one workspace for notes, tasks, wikis, and databases.',
        link: 'https://notion.so',
        rating: 4.6,
        badge: 'Freemium',
        features: ['Note Taking', 'Task Management', 'Databases', 'Collaboration'],
        pricing: 'Free - $8/month',
        dateAdded: '2024-01-07'
    },
    {
        category: 'Productivity',
        id: 'todoist',
        name: 'Todoist',
        icon: 'fas fa-tasks',
        description: 'Task management app that helps you organize and prioritize your tasks.',
        link: 'https://todoist.com',
        rating: 4.4,
        badge: 'Freemium',
        features: ['Task Management', 'Projects', 'Labels', 'Filters'],
        pricing: 'Free - $4/month',
        dateAdded: '2024-01-08'
    },
    {
        category: 'Productivity',
        id: 'slack',
        name: 'Slack',
        icon: 'fab fa-slack',
        description: 'Business communication platform for teams and organizations.',
        link: 'https://slack.com',
        rating: 4.3,
        badge: 'Freemium',
        features: ['Team Chat', 'File Sharing', 'Integrations', 'Video Calls'],
        pricing: 'Free - $6.67/month',
        dateAdded: '2024-01-09'
    },
    
    // AI Tools
    {
        category: 'AI',
        id: 'chatgpt',
        name: 'ChatGPT',
        icon: 'fas fa-robot',
        description: 'AI-powered chatbot for conversations, writing, and problem-solving.',
        link: 'https://chat.openai.com',
        rating: 4.7,
        badge: 'Freemium',
        features: ['AI Chat', 'Writing Assistant', 'Code Generation', 'Analysis'],
        pricing: 'Free - $20/month',
        dateAdded: '2024-01-10'
    },
    {
        category: 'AI',
        id: 'midjourney',
        name: 'Midjourney',
        icon: 'fas fa-magic',
        description: 'AI art generator that creates images from text descriptions.',
        link: 'https://midjourney.com',
        rating: 4.5,
        badge: 'Premium',
        features: ['AI Art Generation', 'Text to Image', 'Style Transfer', 'High Resolution'],
        pricing: '$10 - $60/month',
        dateAdded: '2024-01-11'
    },
    {
        category: 'AI',
        id: 'grammarly',
        name: 'Grammarly',
        icon: 'fas fa-spell-check',
        description: 'AI-powered writing assistant for grammar, spelling, and style.',
        link: 'https://grammarly.com',
        rating: 4.4,
        badge: 'Freemium',
        features: ['Grammar Check', 'Spell Check', 'Style Suggestions', 'Plagiarism Detection'],
        pricing: 'Free - $12/month',
        dateAdded: '2024-01-12'
    },
    
    // Analytics Tools
    {
        category: 'Analytics',
        id: 'google-analytics',
        name: 'Google Analytics',
        icon: 'fas fa-chart-line',
        description: 'Web analytics service for tracking and reporting website traffic.',
        link: 'https://analytics.google.com',
        rating: 4.3,
        badge: 'Free',
        features: ['Website Analytics', 'Traffic Analysis', 'Goal Tracking', 'Custom Reports'],
        pricing: 'Free',
        dateAdded: '2024-01-13'
    },
    {
        category: 'Analytics',
        id: 'hotjar',
        name: 'Hotjar',
        icon: 'fas fa-fire',
        description: 'Website heatmaps and behavior analytics tool.',
        link: 'https://hotjar.com',
        rating: 4.2,
        badge: 'Freemium',
        features: ['Heatmaps', 'Session Recordings', 'Surveys', 'User Feedback'],
        pricing: 'Free - $39/month',
        dateAdded: '2024-01-14'
    },
    {
        category: 'Analytics',
        id: 'mixpanel',
        name: 'Mixpanel',
        icon: 'fas fa-chart-pie',
        description: 'Product analytics platform for tracking user interactions.',
        link: 'https://mixpanel.com',
        rating: 4.1,
        badge: 'Freemium',
        features: ['Event Tracking', 'User Segmentation', 'Retention Analysis', 'A/B Testing'],
        pricing: 'Free - $20/month',
        dateAdded: '2024-01-15'
    },
    
    // Marketing Tools
    {
        category: 'Marketing',
        id: 'mailchimp',
        name: 'Mailchimp',
        icon: 'fas fa-envelope',
        description: 'Email marketing platform for creating and sending campaigns.',
        link: 'https://mailchimp.com',
        rating: 4.2,
        badge: 'Freemium',
        features: ['Email Marketing', 'Automation', 'Templates', 'Analytics'],
        pricing: 'Free - $299/month',
        dateAdded: '2024-01-16'
    },
    {
        category: 'Marketing',
        id: 'hootsuite',
        name: 'Hootsuite',
        icon: 'fas fa-share-alt',
        description: 'Social media management platform for scheduling and monitoring.',
        link: 'https://hootsuite.com',
        rating: 4.0,
        badge: 'Freemium',
        features: ['Social Media Scheduling', 'Analytics', 'Team Collaboration', 'Content Curation'],
        pricing: 'Free - $49/month',
        dateAdded: '2024-01-17'
    },
    {
        category: 'Marketing',
        id: 'hubspot',
        name: 'HubSpot',
        icon: 'fas fa-bullhorn',
        description: 'Inbound marketing, sales, and service software platform.',
        link: 'https://hubspot.com',
        rating: 4.4,
        badge: 'Freemium',
        features: ['CRM', 'Marketing Automation', 'Sales Tools', 'Customer Service'],
        pricing: 'Free - $3,200/month',
        dateAdded: '2024-01-18'
    },
    
    // Business Tools
    {
        category: 'Business',
        id: 'zoom',
        name: 'Zoom',
        icon: 'fas fa-video',
        description: 'Video conferencing and online meeting platform.',
        link: 'https://zoom.us',
        rating: 4.3,
        badge: 'Freemium',
        features: ['Video Conferencing', 'Screen Sharing', 'Recording', 'Webinars'],
        pricing: 'Free - $19.99/month',
        dateAdded: '2024-01-19'
    },
    {
        category: 'Business',
        id: 'trello',
        name: 'Trello',
        icon: 'fas fa-clipboard-list',
        description: 'Project management tool using boards, lists, and cards.',
        link: 'https://trello.com',
        rating: 4.2,
        badge: 'Freemium',
        features: ['Project Management', 'Kanban Boards', 'Team Collaboration', 'Automation'],
        pricing: 'Free - $10/month',
        dateAdded: '2024-01-20'
    },
    {
        category: 'Business',
        id: 'asana',
        name: 'Asana',
        icon: 'fas fa-project-diagram',
        description: 'Work management platform for teams to organize and track work.',
        link: 'https://asana.com',
        rating: 4.4,
        badge: 'Freemium',
        features: ['Project Management', 'Task Tracking', 'Team Collaboration', 'Timeline View'],
        pricing: 'Free - $24.99/month',
        dateAdded: '2024-01-21'
    }
];

// Function to get all tools
function getAllTools() {
    return toolsData;
}

// Function to get tools by category
function getToolsByCategory(category) {
    return toolsData.filter(tool => tool.category === category);
}

// Function to search tools
function searchTools(query) {
    const searchTerm = query.toLowerCase();
    return toolsData.filter(tool => 
        tool.name.toLowerCase().includes(searchTerm) ||
        tool.description.toLowerCase().includes(searchTerm) ||
        tool.category.toLowerCase().includes(searchTerm) ||
        tool.features.some(feature => feature.toLowerCase().includes(searchTerm))
    );
}

// Function to get tool by ID
function getToolById(id) {
    return toolsData.find(tool => tool.id === id);
}

// Function to get all categories
function getAllCategories() {
    return [...new Set(toolsData.map(tool => tool.category))];
}

// Function to get tools count by category
function getToolsCountByCategory() {
    const categories = getAllCategories();
    return categories.reduce((acc, category) => {
        acc[category] = toolsData.filter(tool => tool.category === category).length;
        return acc;
    }, {});
}

// Function to get top rated tools
function getTopRatedTools(limit = 10) {
    return toolsData
        .sort((a, b) => b.rating - a.rating)
        .slice(0, limit);
}

// Function to get newest tools
function getNewestTools(limit = 10) {
    return toolsData
        .sort((a, b) => new Date(b.dateAdded) - new Date(a.dateAdded))
        .slice(0, limit);
}

// Function to get free tools
function getFreeTools() {
    return toolsData.filter(tool => tool.badge === 'Free');
}

// Function to get premium tools
function getPremiumTools() {
    return toolsData.filter(tool => tool.badge === 'Premium');
}

// Function to get freemium tools
function getFreemiumTools() {
    return toolsData.filter(tool => tool.badge === 'Freemium');
}

// Function to add a new tool (for future use)
function addTool(tool) {
    // Validate tool object
    if (!tool.id || !tool.name || !tool.category) {
        console.error('Tool must have id, name, and category');
        return false;
    }
    
    // Check if tool already exists
    if (toolsData.find(t => t.id === tool.id)) {
        console.error('Tool with this ID already exists');
        return false;
    }
    
    // Add default values
    const newTool = {
        category: tool.category,
        id: tool.id,
        name: tool.name,
        icon: tool.icon || 'fas fa-cube',
        description: tool.description || '',
        link: tool.link || '#',
        rating: tool.rating || 0,
        badge: tool.badge || 'Free',
        features: tool.features || [],
        pricing: tool.pricing || 'Free',
        dateAdded: tool.dateAdded || new Date().toISOString().split('T')[0]
    };
    
    toolsData.push(newTool);
    return true;
}

// Function to update a tool (for future use)
function updateTool(id, updates) {
    const toolIndex = toolsData.findIndex(tool => tool.id === id);
    if (toolIndex === -1) {
        console.error('Tool not found');
        return false;
    }
    
    toolsData[toolIndex] = { ...toolsData[toolIndex], ...updates };
    return true;
}

// Function to remove a tool (for future use)
function removeTool(id) {
    const toolIndex = toolsData.findIndex(tool => tool.id === id);
    if (toolIndex === -1) {
        console.error('Tool not found');
        return false;
    }
    
    toolsData.splice(toolIndex, 1);
    return true;
}

// Export functions for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        toolsData,
        getAllTools,
        getToolsByCategory,
        searchTools,
        getToolById,
        getAllCategories,
        getToolsCountByCategory,
        getTopRatedTools,
        getNewestTools,
        getFreeTools,
        getPremiumTools,
        getFreemiumTools,
        addTool,
        updateTool,
        removeTool
    };
}

// Override the default tools function in app.js
if (typeof getDefaultTools !== 'undefined') {
    window.getDefaultTools = getAllTools;
}