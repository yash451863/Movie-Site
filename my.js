// Sample JavaScript for CineView
        // Movie data
        const movies = [
            {
                id: 1,
                title: "Avengers: Endgame",
                year: 2019,
                rating: 8.4,
                runtime: "181 min",
                genre: "Action, Adventure, Drama",
                director: "Anthony Russo, Joe Russo",
                cast: "Robert Downey Jr., Chris Evans, Mark Ruffalo",
                description: "After the devastating events of Avengers: Infinity War, the universe is in ruins. With the help of remaining allies, the Avengers assemble once more in order to reverse Thanos' actions and restore balance to the universe.",
                poster: "images/avengers.jpeg",
                trailer: "https://youtu.be/LPhqL4DqzBg?si=AFQnMudgczC8AGVZ",
                releaseDate: "26 April 2019",
                boxOffice: "$2.798B"
            },
            
            {
                id: 2,
                title: "Moon Knight",
                year: 2021,
                rating: 7.6,
                sesions:"1 seasons",
                episodes:"5 episodes",
                runtime: "45 min",
                genre: "Action, Adventure, Drama",
                director: " Mohamed Diab",
                cast: "Oscar Isaac, Ethan Hawke, May Calamawy",
                description: " Moon Knight follows Steven Grant, a mild-mannered gift-shop employee who becomes plagued with blackouts and memories of another life. He discovers he has dissociative identity disorder and shares a body with Marc Spector, a mercenary with a darker past. As they navigate their complex identities, they are drawn into a deadly mystery involving Egyptian gods and must confront their own demons to survive.",
                poster: "images/Moon Knight HD.jpg",
                releaseDate: "30 March 2022",
                boxOffice: "TV Series"
            },
            {
                id: 3,
                title: "Falcon and the Winter Soldier",
                year: 2021,
                rating: 7.2,
                sesions:"1 seasons",
                episodes:"6 episodes",
                runtime: "50 min",
                genre: " Action, Adventure, Drama",
                director: " Kari Skogland",
                cast: " Anthony Mackie, Sebastian Stan, Daniel Brühl",
                description: " Following the events of Avengers: Endgame, Sam Wilson (The Falcon) and Bucky Barnes (The Winter Soldier) team up on a global adventure that tests their abilities—and their patience. As they face a new threat in the form of the Flag Smashers, a group seeking to restore the world to its pre-Blip state, they must confront their own pasts and what it means to be heroes in a world that is rapidly changing.",
                poster: "images/THE FALCON AND THE WINTER SOLDIER (2021).jpg",
                releaseDate: " 19 March 2021",
                boxOffice: " TV Series"
            },
            {
                id: 4,
                title: "Stranger Things",
                year: 2016,
                rating: 8.7,
                runtime: "51 min",
                genre: "Drama, Fantasy, Horror, Mystery, Sci-Fi, Thriller",
                director: "The Duffer Brothers",
                cast: "Millie Bobby Brown, Finn Wolfhard, Winona Ryder",
                description: "When a young boy vanishes, a small town uncovers a mystery involving a government experiment, terrifying supernatural forces, and an odd little girl.",
                poster: "images/Stranger Things.jpeg",
                releaseDate: "15 July 2016",
                boxOffice: "TV Series"
            },
            {
                id: 9,
                title: "Thor: Love and Thunder",
                year: 2022,
                rating: 8.3,
                runtime: "119min",
                genre: "Action, Adventure, Comedy",
                director: " Taika Waititi",
                cast: "Chris Hemsworth, Natalie Portman, Christian Bale",
                description: "Thor: Love and Thunder opened to a worldwide box office of $303.2 million in its debut weekend, with $144 million domestically and $159.2 million internationally, making it the #1 film in nearly all markets and the third-highest international opening for any film during the pandemic era. The film also achieved the fourth-highest domestic opening of the pandemic era and the third-highest domestic opening of 2022.",
                poster: "images/Thor Love.jpeg",
                releaseDate: "23 June 2022",
                boxOffice: "$760.9 million worldwide",
                trailer: "https://youtu.be/Go8nTmfrQd8?si=_EZhWNXjvcOR36if"
                 
            },
            {
                id: 5,
                title: "Shang-Chi and the Legend of the Ten Rings",
                year: 2021,
                rating: 7.4,
                runtime: "132 min",
                genre: "Action, Adventure, Fantasy",
                director: " Destin Daniel Cretton",
                cast: "Simu Liu, Awkwafina, Meng'er Zhang",
                description: "Shang-Chi and the Legend of the Ten Rings is a 2021 Marvel Cinematic Universe film that follows Shang-Chi, a skilled martial artist who must confront his past and his father, the leader of the Ten Rings organization. The film explores themes of identity, family, and destiny as Shang-Chi navigates his dual life and battles mystical forces. It features groundbreaking representation as the first MCU film with an Asian lead and a predominantly Asian cast, blending action, fantasy, and cultural elements to create a unique superhero story.",
                poster: "images/Shang Chi.jpeg",
                releaseDate: "3 September 2021",
                boxOffice: "$432.2M"
            },
            {
                id: 6,
                title: "Black Panther",
                year: 2018,
                rating: 7.3,
                runtime: "135 min",
                genre: "Action, Adventure, Drama",
                director: "Ryan Coogler",
                cast: "Letitia Wright, Lupita Nyong'o, Danai Gurira",
                description: "The people of Wakanda fight to protect their home from intervening world powers as they mourn the death of King T'Challa.",
                poster: "images/Black Panther.jpeg",
                releaseDate: "16 February 2018",
                boxOffice: "$859.2M"
            },
            {
                id: 7,
                title: "captain marvel",
                year: 2019,
                rating: 6.9,
                runtime: "124 min",
                genre: "Action, Adventure, Sci-Fi",
                director: "Anna Boden, Ryan Fleck",
                cast: "Brie Larson, Samuel L. Jackson, Ben Mendelsohn",
                description: "Carol Danvers becomes one of the universe's most powerful heroes when Earth is caught in the middle of a galactic war between two",
                poster: "images/Captain Marvel.jpeg",
                releaseDate: " 8 March 2019",
                boxOffice: "$1.1B"
                
            },
            {
                id: 8,
                title: "Doctor Strange multiverse of madness",
                year: 2022,
                rating: 7.2,
                runtime: "126 min",
                genre: "Action, Adventure, Fantasy, Horror",
                director: "Sam Raimi",
                cast: "Benedict Cumberbatch, Elizabeth Olsen, Chiwetel Ejiofor",
                description: "Dr. Stephen Strange casts a forbidden spell that opens the doorway to the multiverse, including alternate versions of himself, whose threat to humanity is too great for the combined forces of Strange, Wong and Wanda Maximoff.",
                poster: "images/dr.jpg",
                releaseDate: "6 May 2022",
                boxOffice: "$955.8M"
            }
        ];

        // DOM Elements
        const featuredMoviesGrid = document.getElementById('featuredMovies');
        const popularMoviesGrid = document.getElementById('popularMovies');
        const topRatedMoviesGrid = document.getElementById('topRatedMovies');
        const searchInput = document.getElementById('searchInput');
        const searchBtn = document.getElementById('searchBtn');
        const movieModal = document.getElementById('movieModal');
        const closeModal = document.getElementById('closeModal');
        const header = document.getElementById('header');
        
        // Profile elements
        const profileBtn = document.getElementById('profileBtn');
        const profileDropdown = document.getElementById('profileDropdown');
        const profileName = document.getElementById('profileName');
        const profileAvatar = document.getElementById('profileAvatar');
        const loginBtn = document.getElementById('loginBtn');
        const logoutBtn = document.getElementById('logoutBtn');
        
        // Auth modal elements
        const authModal = document.getElementById('authModal');
        const authTabs = document.querySelectorAll('.auth-tab');
        const loginForm = document.getElementById('loginForm');
        const signupForm = document.getElementById('signupForm');
        const switchToSignup = document.getElementById('switchToSignup');
        const switchToLogin = document.getElementById('switchToLogin');

        // User state
        let currentUser = null;

        // Initialize the page
        document.addEventListener('DOMContentLoaded', function() {
            displayMovies();
            setupEventListeners();
            checkUserState();
        });

        // Check if user is logged in
        function checkUserState() {
            const savedUser = localStorage.getItem('currentUser');
            if (savedUser) {
                currentUser = JSON.parse(savedUser);
                updateProfileDisplay();
            }
        }

        // Update profile display based on login state
        function updateProfileDisplay() {
            if (currentUser) {
                profileName.textContent = currentUser.name;
                updateProfileAvatar(currentUser.name);
                loginBtn.style.display = 'none';
                logoutBtn.style.display = 'block';
            } else {
                profileName.textContent = 'Guest';
                profileAvatar.innerHTML = '<i class="fas fa-user"></i>';
                profileAvatar.className = 'profile-img guest-avatar';
                loginBtn.style.display = 'block';
                logoutBtn.style.display = 'none';
            }
        }

        // Update profile avatar with user initials
        function updateProfileAvatar(name) {
            // Get initials from name
            const initials = name
                .split(' ')
                .map(word => word.charAt(0).toUpperCase())
                .join('');
            
            // Update avatar
            profileAvatar.textContent = initials;
            profileAvatar.className = 'profile-img user-avatar';
        }

        // Display movies in their respective sections
        function displayMovies() {
            // Featured movies (first 4)
            const featuredMovies = movies.slice(0, 4);
            featuredMoviesGrid.innerHTML = featuredMovies.map(movie => createMovieCard(movie)).join('');
            
            // Popular movies (all, sorted by box office)
            const popularMovies = [...movies].sort((a, b) => {
                // Convert box office strings to numbers for comparison
                const aBoxOffice = parseFloat(a.boxOffice.replace(/[^0-9.]/g, ''));
                const bBoxOffice = parseFloat(b.boxOffice.replace(/[^0-9.]/g, ''));
                return bBoxOffice - aBoxOffice;
            });
            popularMoviesGrid.innerHTML = popularMovies.map(movie => createMovieCard(movie)).join('');
            
            // Top rated movies (all, sorted by rating)
            const topRatedMovies = [...movies].sort((a, b) => b.rating - a.rating);
            topRatedMoviesGrid.innerHTML = topRatedMovies.map(movie => createMovieCard(movie)).join('');
        }

        // Create movie card HTML
        function createMovieCard(movie) {
            return `
                <div class="movie-card" data-id="${movie.id}">
                    <img src="${movie.poster}" alt="${movie.title}" class="movie-poster">
                    <div class="movie-info">
                        <h3 class="movie-title">${movie.title}</h3>
                        <div class="movie-meta">
                            <span class="rating"><i class="fas fa-star"></i> ${movie.rating}</span>
                            <span>${movie.year}</span>
                        </div>
                    </div>
                </div>
            `;
        }

        // Setup event listeners
        function setupEventListeners() {
            // Movie card clicks
            document.querySelectorAll('.movie-card').forEach(card => {
                card.addEventListener('click', function() {
                    const movieId = parseInt(this.getAttribute('data-id'));
                    const movie = movies.find(m => m.id === movieId);
                    if (movie) {
                        openMovieModal(movie);
                    }
                });
            });

            // Close modal
            closeModal.addEventListener('click', closeMovieModal);
            
            // Close modal when clicking outside
            window.addEventListener('click', function(event) {
                if (event.target === movieModal) {
                    closeMovieModal();
                }
                if (event.target === authModal) {
                    closeAuthModal();
                }
            });

            // Search functionality
            searchBtn.addEventListener('click', performSearch);
            searchInput.addEventListener('keyup', function(event) {
                if (event.key === 'Enter') {
                    performSearch();
                }
            });

            // Header scroll effect
            window.addEventListener('scroll', function() {
                if (window.scrollY > 100) {
                    header.classList.add('scrolled');
                } else {
                    header.classList.remove('scrolled');
                }
            });

            // Profile dropdown
            profileBtn.addEventListener('click', function(e) {
                e.stopPropagation();
                profileDropdown.classList.toggle('active');
            });

            // Close dropdown when clicking elsewhere
            document.addEventListener('click', function() {
                profileDropdown.classList.remove('active');
            });

            // Auth modal
            loginBtn.addEventListener('click', function(e) {
                e.preventDefault();
                openAuthModal('login');
            });

            logoutBtn.addEventListener('click', function(e) {
                e.preventDefault();
                logout();
            });

            // Auth tabs
            authTabs.forEach(tab => {
                tab.addEventListener('click', function() {
                    const tabName = this.getAttribute('data-tab');
                    switchAuthTab(tabName);
                });
            });

            // Switch between login and signup
            switchToSignup.addEventListener('click', function(e) {
                e.preventDefault();
                switchAuthTab('signup');
            });

            switchToLogin.addEventListener('click', function(e) {
                e.preventDefault();
                switchAuthTab('login');
            });

            // Form submissions
            loginForm.addEventListener('submit', function(e) {
                e.preventDefault();
                handleLogin();
            });

            signupForm.addEventListener('submit', function(e) {
                e.preventDefault();
                handleSignup();
            });
        }

        // Open movie modal with details
        function openMovieModal(movie) {
            document.getElementById('modalPoster').src = movie.poster;
            document.getElementById('modalTitle').textContent = movie.title;
            document.getElementById('modalRating').innerHTML = `<i class="fas fa-star"></i> ${movie.rating}`;
            document.getElementById('modalYear').textContent = movie.year;
            document.getElementById('modalRuntime').textContent = movie.runtime;
            document.getElementById('modalGenre').textContent = movie.genre;
            document.getElementById('modalDescription').textContent = movie.description;
            document.getElementById('modalDirector').textContent = movie.director;
            document.getElementById('modalCast').textContent = movie.cast;
            document.getElementById('modalReleaseDate').textContent = movie.releaseDate;
            document.getElementById('modalBoxOffice').textContent = movie.boxOffice;
            
            // Attach dataset attributes for interactions
            const watchBtn = document.getElementById('watchTrailerBtn');
            const favBtn = document.getElementById('addFavBtn');
            const laterBtn = document.getElementById('addWatchLaterBtn');
            if (watchBtn) {
                if (movie.trailer) {
                    watchBtn.dataset.trailer = movie.trailer;
                    watchBtn.style.display = '';
                } else {
                    watchBtn.dataset.trailer = '';
                    watchBtn.style.display = 'none';
                }
            }
            if (favBtn) favBtn.dataset.movieId = movie.id;
            if (laterBtn) laterBtn.dataset.movieId = movie.id;

            movieModal.style.display = 'block';
            document.body.style.overflow = 'hidden'; // Prevent scrolling
        }

        // Close movie modal
        function closeMovieModal() {
            movieModal.style.display = 'none';
            document.body.style.overflow = 'auto'; // Re-enable scrolling
        }

        // Open auth modal
        function openAuthModal(tab) {
            authModal.style.display = 'block';
            document.body.style.overflow = 'hidden';
            switchAuthTab(tab);
        }

        // Close auth modal
        function closeAuthModal() {
            authModal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }

        // Switch between login and signup tabs
        function switchAuthTab(tab) {
            // Update tabs
            authTabs.forEach(t => {
                if (t.getAttribute('data-tab') === tab) {
                    t.classList.add('active');
                } else {
                    t.classList.remove('active');
                }
            });

            // Update forms
            if (tab === 'login') {
                loginForm.classList.add('active');
                signupForm.classList.remove('active');
            } else {
                loginForm.classList.remove('active');
                signupForm.classList.add('active');
            }
        }

        // Handle login
        function handleLogin() {
            const email = document.getElementById('loginEmail').value;
            const password = document.getElementById('loginPassword').value;
            
            // Simple validation
            if (!email || !password) {
                alert('Please fill in all fields');
                return;
            }
            
            // In a real app, you would send this to a server
            // For demo purposes, we'll use localStorage
            const users = JSON.parse(localStorage.getItem('users')) || [];
            const user = users.find(u => u.email === email && u.password === password);
            
            if (user) {
                currentUser = user;
                localStorage.setItem('currentUser', JSON.stringify(currentUser));
                updateProfileDisplay();
                closeAuthModal();
                alert(`Welcome back, ${user.name}!`);
            } else {
                alert('Invalid email or password');
            }
        }

        // Handle signup
        function handleSignup() {
            const name = document.getElementById('signupName').value;
            const email = document.getElementById('signupEmail').value;
            const password = document.getElementById('signupPassword').value;
            const confirmPassword = document.getElementById('signupConfirmPassword').value;
            
            // Simple validation
            if (!name || !email || !password || !confirmPassword) {
                alert('Please fill in all fields');
                return;
            }
            
            if (password !== confirmPassword) {
                alert('Passwords do not match');
                return;
            }
            
            if (password.length < 6) {
                alert('Password must be at least 6 characters long');
                return;
            }
            
            // Check if user already exists
            const users = JSON.parse(localStorage.getItem('users')) || [];
            if (users.find(u => u.email === email)) {
                alert('User with this email already exists');
                return;
            }
            
            // Create new user
            const newUser = {
                id: Date.now(),
                name,
                email,
                password // In a real app, you would hash this
            };
            
            users.push(newUser);
            localStorage.setItem('users', JSON.stringify(users));
            
            // Log the user in
            currentUser = newUser;
            localStorage.setItem('currentUser', JSON.stringify(currentUser));
            updateProfileDisplay();
            closeAuthModal();
            alert(`Welcome to CineView, ${name}!`);
        }

        // Handle logout
        function logout() {
            currentUser = null;
            localStorage.removeItem('currentUser');
            updateProfileDisplay();
            alert('You have been logged out');
        }

        // Perform search
        function performSearch() {
            const searchTerm = searchInput.value.toLowerCase().trim();
            
            if (searchTerm === '') {
                displayMovies(); // Reset to original display if search is empty
                return;
            }
            
            const filteredMovies = movies.filter(movie => 
                movie.title.toLowerCase().includes(searchTerm) ||
                movie.genre.toLowerCase().includes(searchTerm) ||
                movie.director.toLowerCase().includes(searchTerm) ||
                movie.cast.toLowerCase().includes(searchTerm)
            );
            
            // Clear all sections
            featuredMoviesGrid.innerHTML = '';
            popularMoviesGrid.innerHTML = '';
            topRatedMoviesGrid.innerHTML = '';
            
            // Display search results in all sections
            if (filteredMovies.length > 0) {
                featuredMoviesGrid.innerHTML = filteredMovies.map(movie => createMovieCard(movie)).join('');
                popularMoviesGrid.innerHTML = filteredMovies.map(movie => createMovieCard(movie)).join('');
                topRatedMoviesGrid.innerHTML = filteredMovies.map(movie => createMovieCard(movie)).join('');
            } else {
                const noResults = '<div class="no-results" style="grid-column: 1/-1; text-align: center; padding: 40px; font-size: 1.2rem;">No movies found matching your search.</div>';
                featuredMoviesGrid.innerHTML = noResults;
                popularMoviesGrid.innerHTML = noResults;
                topRatedMoviesGrid.innerHTML = noResults;
            }
            
            // Reattach event listeners to the new movie cards
            document.querySelectorAll('.movie-card').forEach(card => {
                card.addEventListener('click', function() {
                    const movieId = parseInt(this.getAttribute('data-id'));
                    const movie = movies.find(m => m.id === movieId);
                    if (movie) {
                        openMovieModal(movie);
                    }
                });
            });
        }
    