   // Destinations data
   const destinations = [
    {
        id: 'maldives',
        name: 'Maldives',
        country: 'Maldives',
        category: 'Beach Paradise',
        description: 'Crystal clear waters and overwater bungalows await in this tropical paradise.',
        image: 'http://static.photos/beach/800x600/1',
        activities: ['beach', 'diving', 'snorkeling', 'luxury', 'tropical'],
        bestTime: 'November to April',
        cost: '$200-500 per night',
        highlights: ['Overwater bungalows', 'Crystal clear lagoons', 'World-class diving', 'Luxury resorts']
    },
    {
        id: 'bali',
        name: 'Bali',
        country: 'Indonesia',
        category: 'Beach Paradise',
        description: 'Vibrant culture meets stunning beaches in this Indonesian island paradise.',
        image: 'http://static.photos/beach/800x600/2',
        activities: ['beach', 'culture', 'temples', 'surfing', 'rice terraces'],
        bestTime: 'April to October',
        cost: '$50-200 per night',
        highlights: ['Ancient temples', 'Rice terraces', 'Vibrant culture', 'Surfing spots']
    },
    {
        id: 'kyoto',
        name: 'Kyoto',
        country: 'Japan',
        category: 'Cultural Gem',
        description: 'Experience ancient temples and traditional tea ceremonies in Japan\'s cultural capital.',
        image: 'http://static.photos/temple/800x600/1',
        activities: ['culture', 'temples', 'tea ceremony', 'gardens', 'history'],
        bestTime: 'March to May, September to November',
        cost: '$100-300 per night',
        highlights: ['Ancient temples', 'Traditional gardens', 'Tea ceremonies', 'Historic districts']
    },
    {
        id: 'angkor',
        name: 'Angkor Wat',
        country: 'Cambodia',
        category: 'Cultural Gem',
        description: 'Explore the magnificent temple complex that\'s one of the wonders of the ancient world.',
        image: 'http://static.photos/temple/800x600/2',
        activities: ['culture', 'temples', 'history', 'photography', 'archaeology'],
        bestTime: 'November to March',
        cost: '$30-100 per night',
        highlights: ['Ancient temples', 'Sunrise views', 'Rich history', 'Archaeological sites']
    },
    {
        id: 'italy',
        name: 'Italy',
        country: 'Italy',
        category: 'Country Highlight',
        description: 'From the canals of Venice to the ruins of Rome, Italy offers endless wonders.',
        image: 'http://static.photos/italy/800x600/1',
        activities: ['culture', 'history', 'art', 'food', 'architecture'],
        bestTime: 'April to June, September to October',
        cost: '$80-250 per night',
        highlights: ['Historic cities', 'World-class art', 'Delicious cuisine', 'Beautiful architecture']
    },
    {
        id: 'newzealand',
        name: 'New Zealand',
        country: 'New Zealand',
        category: 'Country Highlight',
        description: 'Breathtaking landscapes and adventure activities in Middle-earth\'s real-life counterpart.',
        image: 'http://static.photos/newzealand/800x600/1',
        activities: ['adventure', 'nature', 'hiking', 'scenery', 'outdoor'],
        bestTime: 'December to February',
        cost: '$100-300 per night',
        highlights: ['Stunning landscapes', 'Adventure sports', 'National parks', 'Scenic beauty']
    }
];

// Search functionality
document.addEventListener('DOMContentLoaded', function() {
    const searchInput = document.getElementById('searchInput');
    const searchButton = document.getElementById('searchButton');
    const searchResults = document.getElementById('searchResults');
    const searchSuggestions = document.getElementById('searchSuggestions');
    const searchCounter = document.getElementById('searchCounter');

    // Search function
    function performSearch(query) {
        if (!query.trim()) {
            searchResults.innerHTML = '';
            searchCounter.classList.add('hidden');
            searchSuggestions.classList.remove('hidden');
            return;
        }

        searchSuggestions.classList.add('hidden');
        searchCounter.classList.remove('hidden');

        const searchTerm = query.toLowerCase();
        const filteredDestinations = destinations.filter(destination => {
            return destination.name.toLowerCase().includes(searchTerm) ||
                   destination.country.toLowerCase().includes(searchTerm) ||
                   destination.category.toLowerCase().includes(searchTerm) ||
                   destination.description.toLowerCase().includes(searchTerm) ||
                   destination.activities.some(activity => activity.toLowerCase().includes(searchTerm));
        });

        displaySearchResults(filteredDestinations, query);
    }

    // Display search results
    function displaySearchResults(results, query) {
        // Update search counter
        const counterText = results.length === 1 ? 
            `Found ${results.length} destination for "${query}"` : 
            `Found ${results.length} destinations for "${query}"`;
        searchCounter.querySelector('span').textContent = counterText;

        if (results.length === 0) {
            searchResults.innerHTML = `
                <div class="col-span-full text-center py-12">
                    <div class="text-gray-400 mb-4">
                        <i data-feather="search" class="w-16 h-16 mx-auto"></i>
                    </div>
                    <h3 class="text-xl font-semibold text-gray-600 mb-2">No destinations found</h3>
                    <p class="text-gray-500">Try searching for "beach", "culture", "adventure", or specific countries like "Japan", "Italy"</p>
                </div>
            `;
            feather.replace();
            return;
        }

        searchResults.innerHTML = results.map(destination => `
            <div class="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition duration-300">
                <img src="${destination.image}" alt="${destination.name}" class="w-full h-48 object-cover">
                <div class="p-6">
                    <div class="flex items-center justify-between mb-2">
                        <h4 class="text-xl font-bold">${destination.name}</h4>
                        <span class="text-sm bg-rose-100 text-rose-600 px-2 py-1 rounded-full">${destination.category}</span>
                    </div>
                    <p class="text-gray-600 mb-4">${destination.description}</p>
                    <div class="flex flex-wrap gap-2 mb-4">
                        ${destination.activities.slice(0, 3).map(activity => 
                            `<span class="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">${activity}</span>`
                        ).join('')}
                    </div>
                    <div class="flex justify-between items-center text-sm text-gray-500 mb-4">
                        <span><i data-feather="calendar" class="w-4 h-4 inline mr-1"></i>${destination.bestTime}</span>
                        <span><i data-feather="dollar-sign" class="w-4 h-4 inline mr-1"></i>${destination.cost}</span>
                    </div>
                    <button class="w-full bg-rose-600 hover:bg-rose-700 text-white font-bold py-2 px-4 rounded-lg transition duration-300 view-more-btn" data-destination="${destination.id}">
                        View Details
                    </button>
                </div>
            </div>
        `).join('');

        feather.replace();
    }

    // Event listeners
    searchButton.addEventListener('click', function() {
        const query = searchInput.value.trim();
        performSearch(query);
    });

    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            const query = searchInput.value.trim();
            performSearch(query);
        }
    });

    // Real-time search as you type
    searchInput.addEventListener('input', function() {
        const query = searchInput.value.trim();
        performSearch(query);
    });

    // Clear search when input is empty
    searchInput.addEventListener('input', function() {
        if (this.value.trim() === '') {
            searchResults.innerHTML = '';
            searchCounter.classList.add('hidden');
            searchSuggestions.classList.remove('hidden');
        }
    });

    // Suggestion tags functionality
    document.querySelectorAll('.suggestion-tag').forEach(tag => {
        tag.addEventListener('click', function() {
            const suggestion = this.textContent;
            searchInput.value = suggestion;
            performSearch(suggestion);
        });
    });

    // Show suggestions when input is focused and empty
    searchInput.addEventListener('focus', function() {
        if (this.value.trim() === '') {
            searchSuggestions.classList.remove('hidden');
        }
    });

    // Hide suggestions when clicking outside
    document.addEventListener('click', function(e) {
        if (!searchInput.contains(e.target) && !searchSuggestions.contains(e.target)) {
            if (searchInput.value.trim() === '') {
                searchSuggestions.classList.add('hidden');
            }
        }
    });
});