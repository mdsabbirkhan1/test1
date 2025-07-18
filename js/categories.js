// Categories Data Management
// This file contains category definitions and management functions

// Category Structure:
// {
//     id: 'category-id',
//     name: 'Category Name',
//     icon: 'fas fa-icon-name',
//     description: 'Category description',
//     color: '#hexcolor'
// }

const categoriesData = [
    {
        id: 'design',
        name: 'Design',
        icon: 'fas fa-palette',
        description: 'Tools for graphic design, UI/UX, and creative work',
        color: '#ff6b6b'
    },
    {
        id: 'development',
        name: 'Development',
        icon: 'fas fa-code',
        description: 'Coding tools, IDEs, and development environments',
        color: '#4ecdc4'
    },
    {
        id: 'productivity',
        name: 'Productivity',
        icon: 'fas fa-tasks',
        description: 'Tools to boost productivity and manage tasks',
        color: '#45b7d1'
    },
    {
        id: 'ai',
        name: 'AI',
        icon: 'fas fa-robot',
        description: 'Artificial intelligence and machine learning tools',
        color: '#96ceb4'
    },
    {
        id: 'analytics',
        name: 'Analytics',
        icon: 'fas fa-chart-line',
        description: 'Data analysis and business intelligence tools',
        color: '#feca57'
    },
    {
        id: 'marketing',
        name: 'Marketing',
        icon: 'fas fa-bullhorn',
        description: 'Digital marketing and advertising tools',
        color: '#ff9ff3'
    },
    {
        id: 'business',
        name: 'Business',
        icon: 'fas fa-briefcase',
        description: 'Business management and collaboration tools',
        color: '#54a0ff'
    },
    {
        id: 'education',
        name: 'Education',
        icon: 'fas fa-graduation-cap',
        description: 'Learning and educational resources',
        color: '#5f27cd'
    },
    {
        id: 'entertainment',
        name: 'Entertainment',
        icon: 'fas fa-gamepad',
        description: 'Games, media, and entertainment tools',
        color: '#00d2d3'
    },
    {
        id: 'health',
        name: 'Health',
        icon: 'fas fa-heartbeat',
        description: 'Health and wellness applications',
        color: '#ff6348'
    },
    {
        id: 'finance',
        name: 'Finance',
        icon: 'fas fa-dollar-sign',
        description: 'Financial management and investment tools',
        color: '#2ed573'
    },
    {
        id: 'communication',
        name: 'Communication',
        icon: 'fas fa-comments',
        description: 'Chat, video calling, and communication tools',
        color: '#3742fa'
    },
    {
        id: 'security',
        name: 'Security',
        icon: 'fas fa-shield-alt',
        description: 'Security and privacy protection tools',
        color: '#f8b500'
    },
    {
        id: 'utilities',
        name: 'Utilities',
        icon: 'fas fa-wrench',
        description: 'System utilities and helper tools',
        color: '#a4b0be'
    },
    {
        id: 'social',
        name: 'Social',
        icon: 'fas fa-users',
        description: 'Social media and networking tools',
        color: '#e056fd'
    },
    {
        id: 'photography',
        name: 'Photography',
        icon: 'fas fa-camera',
        description: 'Photo editing and photography tools',
        color: '#ff7675'
    },
    {
        id: 'video',
        name: 'Video',
        icon: 'fas fa-video',
        description: 'Video editing and production tools',
        color: '#fd79a8'
    },
    {
        id: 'music',
        name: 'Music',
        icon: 'fas fa-music',
        description: 'Music production and audio tools',
        color: '#fdcb6e'
    },
    {
        id: 'writing',
        name: 'Writing',
        icon: 'fas fa-pen',
        description: 'Writing and content creation tools',
        color: '#6c5ce7'
    },
    {
        id: 'ecommerce',
        name: 'E-commerce',
        icon: 'fas fa-shopping-cart',
        description: 'Online store and e-commerce tools',
        color: '#00b894'
    }
];

// Function to get all categories
function getAllCategories() {
    return categoriesData;
}

// Function to get category by ID
function getCategoryById(id) {
    return categoriesData.find(category => category.id === id);
}

// Function to get category by name
function getCategoryByName(name) {
    return categoriesData.find(category => 
        category.name.toLowerCase() === name.toLowerCase()
    );
}

// Function to get category icon
function getCategoryIcon(categoryName) {
    const category = getCategoryByName(categoryName);
    return category ? category.icon : 'fas fa-cube';
}

// Function to get category color
function getCategoryColor(categoryName) {
    const category = getCategoryByName(categoryName);
    return category ? category.color : '#6c757d';
}

// Function to get category description
function getCategoryDescription(categoryName) {
    const category = getCategoryByName(categoryName);
    return category ? category.description : 'Tools and utilities';
}

// Function to add a new category
function addCategory(category) {
    // Validate category object
    if (!category.id || !category.name) {
        console.error('Category must have id and name');
        return false;
    }
    
    // Check if category already exists
    if (categoriesData.find(c => c.id === category.id)) {
        console.error('Category with this ID already exists');
        return false;
    }
    
    // Add default values
    const newCategory = {
        id: category.id,
        name: category.name,
        icon: category.icon || 'fas fa-cube',
        description: category.description || 'Tools and utilities',
        color: category.color || '#6c757d'
    };
    
    categoriesData.push(newCategory);
    return true;
}

// Function to update a category
function updateCategory(id, updates) {
    const categoryIndex = categoriesData.findIndex(category => category.id === id);
    if (categoryIndex === -1) {
        console.error('Category not found');
        return false;
    }
    
    categoriesData[categoryIndex] = { ...categoriesData[categoryIndex], ...updates };
    return true;
}

// Function to remove a category
function removeCategory(id) {
    const categoryIndex = categoriesData.findIndex(category => category.id === id);
    if (categoryIndex === -1) {
        console.error('Category not found');
        return false;
    }
    
    categoriesData.splice(categoryIndex, 1);
    return true;
}

// Function to get categories with tool counts
function getCategoriesWithCounts(tools) {
    return categoriesData.map(category => {
        const toolCount = tools.filter(tool => 
            tool.category.toLowerCase() === category.name.toLowerCase()
        ).length;
        
        return {
            ...category,
            toolCount
        };
    }).filter(category => category.toolCount > 0);
}

// Function to search categories
function searchCategories(query) {
    const searchTerm = query.toLowerCase();
    return categoriesData.filter(category => 
        category.name.toLowerCase().includes(searchTerm) ||
        category.description.toLowerCase().includes(searchTerm)
    );
}

// Function to get popular categories (with most tools)
function getPopularCategories(tools, limit = 6) {
    const categoriesWithCounts = getCategoriesWithCounts(tools);
    return categoriesWithCounts
        .sort((a, b) => b.toolCount - a.toolCount)
        .slice(0, limit);
}

// Function to get category statistics
function getCategoryStats(tools) {
    const stats = {
        totalCategories: categoriesData.length,
        categoriesWithTools: 0,
        averageToolsPerCategory: 0,
        mostPopularCategory: null,
        leastPopularCategory: null
    };
    
    const categoriesWithCounts = getCategoriesWithCounts(tools);
    stats.categoriesWithTools = categoriesWithCounts.length;
    
    if (categoriesWithCounts.length > 0) {
        stats.averageToolsPerCategory = Math.round(
            categoriesWithCounts.reduce((sum, cat) => sum + cat.toolCount, 0) / categoriesWithCounts.length
        );
        
        const sortedCategories = categoriesWithCounts.sort((a, b) => b.toolCount - a.toolCount);
        stats.mostPopularCategory = sortedCategories[0];
        stats.leastPopularCategory = sortedCategories[sortedCategories.length - 1];
    }
    
    return stats;
}

// Export functions for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        categoriesData,
        getAllCategories,
        getCategoryById,
        getCategoryByName,
        getCategoryIcon,
        getCategoryColor,
        getCategoryDescription,
        addCategory,
        updateCategory,
        removeCategory,
        getCategoriesWithCounts,
        searchCategories,
        getPopularCategories,
        getCategoryStats
    };
}

// Make functions available globally
window.getCategoryIcon = getCategoryIcon;
window.getCategoryColor = getCategoryColor;
window.getCategoryDescription = getCategoryDescription;
window.getAllCategories = getAllCategories;