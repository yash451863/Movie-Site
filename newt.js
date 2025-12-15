// Sample JavaScript for CineView
        // Movie data
        const movies = [
            {
                id: 1,
                title: "Harry Potter and the Philosopher's Stone",
                year: 2001,
                rating: 7.7,
                runtime: "159 min",
                genre: " Family/Fantasy",
                director: " Chris Columbus",
                cast: "Daniel Radcliffe, Emma Watson, Rupert Grint, Richard Harris,Robbie Coltrane.",
                description: "Harry Potter, an eleven-year-old orphan, discovers that he is a wizard and is invited to study at Hogwarts. Even as he escapes a dreary life and enters a world of magic, he finds trouble awaiting him.",
                poster: "images/hp1.jpeg",
                releaseDate: "4 November 2001 ",
                boxOffice: "$1.028B"
            },
            
            {
                id: 2,
                title: "Harry Potter and the Chamber of Secrets",
                year: 2002,
                rating: 7.4,
                runtime: "161 min",
                genre: " Fantasy/Mystery",
                director: " Chris Columbus",
                cast: "Daniel Radcliffe, Emma Watson, Rupert Grint, Richard Harris,Robbie Coltrane.",
                description: "The Dursleys were so mean and hideous that summer that all Harry Potter wanted was to get back to the Hogwarts School for Witchcraft and Wizardry. But just as he's packing his bags, Harry receives a warning from a strange, impish creature named Dobby who says that if he returns to Hogwarts, disaster will strike. Ignoring Dobby's warning, Harry returns to Hogwarts, where a mysterious series of attacks is terrorizing the school. Could the heir of Salazar Slytherin be behind the attacks? With the help of his friends Ron and Hermione, Harry sets out to solve the mystery and save the school.",
                poster: "images/hp2.jpeg",
                releaseDate: "3 November 2002",
                boxOffice: "$879.5M"
            },
            {
                id: 3,
                title: "harry potter and the prisoner of azkaban",
                year: 2004,
                rating: 7.9,
                runtime: "142 min",
                genre: "Fantasy/Mystery",
                director: "Chris Columbus",
                cast: "Daniel Radcliffe, Emma Watson, Rupert Grint, Richard Harris,Robbie Coltrane.",
                description: "Harry Potter and the Prisoner of Azkaban is a 2004 fantasy film directed by Alfonso Cuarón, based on J.K. Rowling's 1999 novel of the same name. The film follows Harry Potter's third year at Hogwarts School of Witchcraft and Wizardry, where he uncovers the truth about his past and the identity of the mysterious Sirius Black.",
                poster: "images/hp3.jpeg",
                releaseDate: "4 June 2004",
                boxOffice: "$796.7M"
            },
            {
                id: 4,
                title: "Harry Potter and the Goblet of Fire",
                year: 2005,
                rating: 7.7,
                runtime: "157 min",
                genre: "Fantasy/Mystery",
                director: "Mike Newell",
                cast: "Daniel Radcliffe, Emma Watson, Rupert Grint, Ralph Fiennes, Michael Gambon.",
                description: "Harry Potter and the Goblet of Fire is a 2005 fantasy film directed by Mike Newell, based on J.K. Rowling's 2000 novel of the same name. The film follows Harry Potter's fourth year at Hogwarts School of Witchcraft and Wizardry, where he is unexpectedly entered into the dangerous Triwizard Tournament.",
                poster: "images/hp4.jpeg",
                releaseDate: "18 November 2005",
                boxOffice: "$896.4M"
            },
            {
                id: 9,
                title: " harry potter and the order of the phoenix",
                year: 2007,
                rating: 7.5,
                runtime: "138 min",
                genre: "Fantasy/Mystery",
                director: " David Yates",
                cast: "Daniel Radcliffe, Emma Watson, Rupert Grint, Imelda Staunton, Ralph Fiennes",
                description: "Harry Potter and the Order of the Phoenix is a 2007 fantasy film directed by David Yates, based on J.K. Rowling's 2003 novel of the same name. The film follows Harry's fifth year at Hogwarts as he battles the return of Lord Voldemort and the Ministry of Magic's denial of his return.",
                poster: "images/hp5.jpeg",
                releaseDate: "11 July 2007",
                boxOffice: "$942M"
                 
            },
            {
                id: 5,
                title: "harry potter and the half-blood prince",
                year: 2009,
                rating: 7.6,
                runtime: "153 min",
                genre: "Fantasy/Mystery",
                director: " David Yates",
                cast: "Daniel Radcliffe, Emma Watson, Rupert Grint, Jim Broadbent, Helena Bonham Carter",
                description: "Harry Potter and the Half-Blood Prince is a 2009 fantasy film directed by David Yates, based on J.K. Rowling's 2005 novel of the same name. The film follows Harry's sixth year at Hogwarts as he discovers more about Voldemort's past and the dark forces threatening the wizarding world.",
                poster: "images/hp6.jpeg",
                releaseDate: "15 July 2009",
                boxOffice: "$934.5M"
            },
            {
                id: 6,
                title: "harry potter and the deathly hallows: part 1",
                year: 2010,
                rating: 7.7,
                runtime: "146 min",
                genre: "Fantasy/Mystery",
                director: "David Yates",
                cast: "Daniel Radcliffe, Emma Watson, Rupert Grint, Jim Broadbent, Helena Bonham Carter",
                description: "Harry Potter and the Deathly Hallows: Part 1 is a 2010 fantasy film directed by David Yates, based on J.K. Rowling's 2007 novel of the same name. The film follows Harry, Ron, and Hermione as they leave Hogwarts behind and embark on a quest to find and destroy Voldemort's Horcruxes.",
                poster: "images/hp7.jpeg",
                releaseDate: "19 November 2010",
                boxOffice: "$976.9M"
            },
            {
                id: 7,
                title: " harry potter and the deathly hallows: part 2",
                year: 2011,
                rating: 8.1,
                runtime: "130 min",
                genre: "Fantasy/Mystery",
                director: "David Yates",
                cast: "Daniel Radcliffe, Emma Watson, Rupert Grint, Ralph Fiennes, Alan Rickman",
                description: "Harry Potter and the Deathly Hallows: Part 2 is a 2011 fantasy film directed by David Yates, based on J.K. Rowling's 2007 novel of the same name. The film follows the final battle between Harry and Voldemort.",
                poster: "images/hp8.jpeg",
                releaseDate: "15 July 2011",
                boxOffice: "$1.34B"
                
            },
            {
                id: 8,
                title: "Fantastic Beasts and Where to Find Them",
                year: 2016,
                rating: 7.3,
                runtime: "132 min",
                genre: "Fantasy/Adventure",
                director: "David Yates",
                cast: "Eddie Redmayne, Katherine Waterston, Dan Fogler",
                description: "Fantastic Beasts and Where to Find Them is a 2016 fantasy film directed by David Yates, based on J.K. Rowling's 2001 guide book of the same name. The film follows magizoologist Newt Scamander as he navigates the wizarding world in 1926 New York.",
                poster: "images/fn.jpeg",
                releaseDate: "18 November 2016",
                boxOffice: "$874.5M"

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
    