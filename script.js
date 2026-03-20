        // DOM Elements
        const usersContainer = document.getElementById('usersContainer');
        const loadingElement = document.getElementById('loading');
        const errorMessage = document.getElementById('errorMessage');
        const errorText = document.getElementById('errorText');
        const userCount = document.getElementById('userCount');
        const refreshBtn = document.getElementById('refreshBtn');
        const retryBtn = document.getElementById('retryBtn');
        const sortSelect = document.getElementById('sortSelect');

        // GitHub API URL
        const GITHUB_API_URL = 'https://api.github.com/users';

        // Store users data
        let usersData = [];

        // Function to generate a random rating (similar to FakeStore)
        const generateRating = () => {
            const rating = (Math.random() * 2 + 3).toFixed(1); // Random rating between 3.0 and 5.0
            const reviewCount = Math.floor(Math.random() * 500) + 50; // Random reviews between 50-550
            return { rating, reviewCount };
        };

        // Function to generate star display
        const generateStars = (rating) => {
            const fullStars = Math.floor(rating);
            const hasHalfStar = rating % 1 >= 0.5;
            
            let starsHtml = '<span class="rating-stars">';
            starsHtml += '<span class="text-yellow-500 mr-1">⭐</span>';
            
            for (let i = 1; i <= 5; i++) {
                if (i <= fullStars) {
                    starsHtml += '<span class="star filled">★</span>';
                } else if (i === fullStars + 1 && hasHalfStar) {
                    starsHtml += '<span class="star filled">★</span>';
                } else {
                    starsHtml += '<span class="star">★</span>';
                }
            }
            
            starsHtml += `</span> <span class="text-gray-500">(${rating})</span>`;
            return starsHtml;
        };

        // Function to get user category (like MEN'S CLOTHING in FakeStore)
        const getUserCategory = (user) => {
            const categories = ['DEVELOPER', 'CONTRIBUTOR', 'ORGANIZATION', 'MAINTAINER'];
            return categories[Math.floor(Math.random() * categories.length)];
        };

        // Function to truncate description
        const truncateText = (text, maxLength) => {
            if (text.length <= maxLength) return text;
            return text.substring(0, maxLength) + '...';
        };

        // Function to generate user description
        const generateDescription = (user) => {
            const descriptions = [
                `A passionate ${user.type.toLowerCase()} on GitHub with a strong presence in the developer community.`,
                `Active ${user.type.toLowerCase()} contributing to open source projects and sharing knowledge.`,
                `GitHub ${user.type.toLowerCase()} with a focus on building innovative software solutions.`,
                `Experienced ${user.type.toLowerCase()} with a track record of collaboration and code contributions.`,
                `Open source enthusiast and ${user.type.toLowerCase()} on the GitHub platform.`
            ];
            return descriptions[Math.floor(Math.random() * descriptions.length)];
        };

        // Function to sort users
        const sortUsers = (users, sortBy) => {
            return [...users].sort((a, b) => {
                if (sortBy === 'login') {
                    return a.login.localeCompare(b.login);
                } else if (sortBy === 'id') {
                    return a.id - b.id;
                } else if (sortBy === 'type') {
                    return a.type.localeCompare(b.type);
                }
                return 0;
            });
        };

        // Function to fetch GitHub users
        const fetchGitHubUsers = async () => {
            // Show loading, hide users container and error
            loadingElement.classList.remove('hidden');
            usersContainer.innerHTML = '';
            errorMessage.classList.add('hidden');
            
            try {
                const response = await fetch(GITHUB_API_URL);
                
                if (!response.ok) {
                    throw new Error(`HTTP error! Status: ${response.status}`);
                }
                
                usersData = await response.json();
                
                // Hide loading
                loadingElement.classList.add('hidden');
                
                // Update user count
                userCount.textContent = usersData.length;
                
                // Render users with current sort
                renderUsers();
                
            } catch (error) {
                // Hide loading
                loadingElement.classList.add('hidden');
                
                // Show error message
                errorText.textContent = `Error: ${error.message}. Please check your internet connection and try again.`;
                errorMessage.classList.remove('hidden');
                console.error('Error fetching GitHub users:', error);
            }
        };

        // Function to render users
        const renderUsers = () => {
            usersContainer.innerHTML = '';
            
            // Sort users based on current selection
            const sortedUsers = sortUsers(usersData, sortSelect.value);
            
            sortedUsers.forEach(user => {
                const rating = generateRating();
                const category = getUserCategory(user);
                const description = generateDescription(user);
                
                const userCard = document.createElement('div');
                userCard.className = 'user-card bg-white rounded-lg shadow-sm border border-gray-200 p-5';
                
                // Category badge color based on category
                let categoryColor = 'bg-blue-100 text-blue-800';
                if (category === 'CONTRIBUTOR') categoryColor = 'bg-green-100 text-green-800';
                if (category === 'ORGANIZATION') categoryColor = 'bg-purple-100 text-purple-800';
                if (category === 'MAINTAINER') categoryColor = 'bg-yellow-100 text-yellow-800';
                
                userCard.innerHTML = `
                    <div class="mb-4">
                        <span class="category-badge ${categoryColor}">${category}</span>
                    </div>
                    
                    <div class="flex items-start mb-4">
                        <img class="h-14 w-14 rounded-full border-2 border-gray-200 mr-4" src="${user.avatar_url}" alt="${user.login}'s avatar">
                        <div>
                            <h3 class="font-bold text-lg text-gray-900">${user.login}</h3>
                            <p class="text-gray-600 text-sm">${user.type} • ID: ${user.id}</p>
                        </div>
                    </div>
                    
                    <p class="text-gray-700 mb-4 text-sm">${truncateText(description, 120)}</p>
                    
                    <div class="mb-4">
                        ${generateStars(rating.rating)}
                        <p class="text-gray-500 text-sm mt-1">${rating.reviewCount} contributions</p>
                    </div>
                    
                    <div class="flex items-center justify-between">
                        <div>
                            <span class="text-gray-900 font-bold text-lg">#${user.id}</span>
                            <p class="text-gray-500 text-sm">User ID</p>
                        </div>
                        
                        <div class="flex space-x-2">
                            <a href="${user.html_url}" target="_blank" class="bg-gray-800 hover:bg-gray-900 text-white px-4 py-2 rounded text-sm font-medium flex items-center transition">
                                <i class="fab fa-github mr-1"></i> Profile
                            </a>
                            <button class="view-details-btn bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded text-sm font-medium flex items-center transition" data-user="${user.login}">
                                <i class="fas fa-external-link-alt mr-1"></i> Details
                            </button>
                        </div>
                    </div>
                    
                    <div class="mt-4 pt-4 border-t border-gray-100 text-xs text-gray-500">
                        <div class="flex justify-between">
                            <span>${Math.random() > 0.5 ? '<i class="fas fa-shipping-fast mr-1"></i> Verified User' : '<i class="fas fa-user-check mr-1"></i> Active'}</span>
                            <span>${user.site_admin ? '<i class="fas fa-crown mr-1"></i> Site Admin' : ''}</span>
                        </div>
                    </div>
                `;
                
                usersContainer.appendChild(userCard);
            });
            
            // Add event listeners to "Details" buttons
            document.querySelectorAll('.view-details-btn').forEach(button => {
                button.addEventListener('click', function() {
                    const username = this.getAttribute('data-user');
                    alert(`More details for GitHub user: ${username}\n\nIn a complete application, this would:\n1. Fetch detailed user data from GitHub API\n2. Show repositories, organizations, etc.\n3. Display user activity and contributions.`);
                });
            });
        };

        // Event Listeners
        refreshBtn.addEventListener('click', fetchGitHubUsers);
        retryBtn.addEventListener('click', fetchGitHubUsers);
        sortSelect.addEventListener('change', () => {
            if (usersData.length > 0) {
                renderUsers();
            }
        });

        // Initial data fetch
        fetchGitHubUsers();