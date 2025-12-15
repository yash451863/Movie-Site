// Sample JavaScript for CineView
        // Movie data
        const movies = [
            {
                id: 1,
                title: "Iron Man",
                year: 2008,
                rating: 7.9,
                runtime: "126 min",
                genre: "Action, Sci-Fi",
                director: "Jon Favreau",
                cast: "Robert Downey Jr., Gwyneth Paltrow, Terrence Howard",
                description: "After being held captive in an Afghan cave, billionaire engineer Tony Stark creates a unique weaponized suit of armor to fight evil.",
                poster: "images/iron.jpeg",
                releaseDate: "2 May 2008",
                boxOffice: "$585.2M"
            },
            
            {
                id: 2,
                title: "Guardians of the Galaxy Vol. 2",
                year: 2017,
                rating: 7.6,
                runtime: "136 min",
                genre: "Action, Adventure, Comedy",
                director: "James Gunn",
                cast: "Chris Pratt, Zoe Saldana, Dave Bautista",
                description: "The Guardians must fight to keep their newfound family together as they unravel the mystery of Peter Quill's true parentage.",
                poster: "images/Guardians of the Galaxy.jpeg",
                releaseDate: "5 May 2017",
                boxOffice: "$863.8M",
            },
            {
                id: 3,
                title: "Ant-Man",
                year: 2015,
                rating: 7.3,
                runtime: "117 min",
                genre: "Action, Adventure, Comedy",
                director: " Peyton Reed",
                cast: "Paul Rudd, Michael Douglas, Evangeline Lilly, Corey Stoll",
                description: " Armed with a super-suit with the astonishing ability to shrink in scale but increase in strength, cat burglar Scott Lang must embrace his inner hero and help his mentor, Dr. Hank Pym, protect the secret behind his spectacular",
                poster: "images/Ant-Man.jpeg",
                releaseDate: "17 July 2015",
                boxOffice: "$519.3M"
            },
            {
                id: 4,
                title: "Black Widow ",
                year: 2021,
                rating: 6.7,
                runtime: "133 min",
                genre: "Action, Adventure, Sci-Fi",
                director: "Cate Shortland",
                cast: "Scarlett Johansson, Florence Pugh, David Harbour",
                description: "Natasha Romanoff, aka Black Widow, confronts the darker parts of her ledger when a dangerous conspiracy with ties to her past arises. Pursued by a force that will stop at nothing to bring her down, Natasha must deal with her history as a spy and the broken relationships left in her wake long before she became an Avenger.",
                poster: "images/Black Widow.jpeg",
                releaseDate: "9 July 2021",
                boxOffice: "$379.8M"
            },
            {
                id: 9,
                title: "Thunderbolts",
                year: 2024,
                rating:  7.2,
                runtime: "126 min",
                genre: "Action, Adventure, Thriller",
                director: "Jake Schreier",
                cast: "Florence Pugh, Sebastian Stan, David Harbour",
                description: "A team of anti-heroes and reformed villains, known as the Thunderbolts, are assembled by a mysterious government agent to undertake dangerous missions that the Avengers cannot handle. As they navigate their own complex motivations and pasts, the Thunderbolts must learn to work together to save the world from a new and formidable threat.",
                poster: "images/Thunderbolts.jpeg",
                releaseDate: "26 July 2024",
                boxOffice: " $382.4M",
                 
            },
            {
                id: 5,
                title: "Eternals",
                year: 2021,
                rating: 6.4,
                runtime: "157 min",
                genre: "Action, Adventure, Drama",
                director: " Chloé Zhao",
                cast: "Gemma Chan, Richard Madden, Kumail Nanjiani",
                description: "The saga of the Eternals",
                poster: "images/Eternals.jpeg",
                releaseDate: "5 November 2021",
                boxOffice: "$402.1M"
            },
            {
                id: 6,
                title: "Deadpool & Wolverine",
                year: 2024,
                rating: 8.1,
                runtime: "128 min",
                genre: "Action, Adventure, Sci-Fi",
                director: " Shawn Levy",
                cast: "Ryan Reynolds, Hugh Jackman, Morena Baccarin",
                description: "Wade Wilson, aka Deadpool, finds himself in a new adventure when he crosses paths with Logan, also known as Wolverine. The two anti-heroes must team up to take down a common enemy while navigating their own complicated pasts and personalities.",
                poster: "images/Deadpool & Wolverine.jpeg",
                releaseDate: "6 March 2024",
                boxOffice: "$786.5M"
            },
            {
                id: 7,
                title: "The Fantastic Four First Steps",
                year: 2025,
                rating: 7.5,
                runtime: "115 min",
                genre: "Action, Adventure, Sci-Fi",
                director: "Matt Shakman",
                cast: "Miles Teller, Kate Mara, Michael B. Jordan",
                description: "Four young outsiders teleport to an alternate and dangerous universe, which alters their physical forms in shocking ways. The four must learn to harness their new abilities and work together to save Earth from a former friend turned enemy.",
                poster: "images/The Fantastic Four First Steps.jpeg",
                releaseDate: "14 February 2025",
                boxOffice: "$332.1M"
                
            },
            {
                id: 8,
                title: "Avengers Age of Ultron",
                year: 2015,
                rating: 7.3,
                runtime: "141 min",
                genre: "Action, Adventure, Sci-Fi",
                director: " Joss Whedon",
                cast: "Robert Downey Jr., Chris Evans, Mark Ruffalo",
                description: "When Tony Stark and Bruce Banner try to jump-start a dormant peacekeeping program called Ultron, things go horribly wrong and it's up to Earth's mightiest heroes to stop the villainous Ultron from enacting his terrible plan.",
                poster: "images/Avengers Age of Ultron.jpeg",
                releaseDate: "1 May 2015",
                boxOffice: "$1.403B"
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
    