// interactions.js — handles Favorites, Watch Later, and Trailer playback
document.addEventListener('DOMContentLoaded', () => {
    // delegated click handler for modal action buttons
    document.addEventListener('click', function(e) {
        const watchBtn = e.target.closest('.watch-trailer-btn');
        const favBtn = e.target.closest('.add-fav-btn');
        const laterBtn = e.target.closest('.add-watchlater-btn');

        if (watchBtn) {
            e.preventDefault();
            const trailer = watchBtn.dataset.trailer || '';
            handleWatchTrailer(watchBtn, trailer);
            return;
        }

        if (favBtn) {
            e.preventDefault();
            const id = favBtn.dataset.movieId;
            handleAddToList('favorites', id);
            return;
        }

        if (laterBtn) {
            e.preventDefault();
            const id = laterBtn.dataset.movieId;
            handleAddToList('watchLater', id);
            return;
        }
    });
});

function handleAddToList(key, movieId) {
    if (!movieId) {
        alert('Movie ID not available');
        return;
    }
    const storageKey = key;
    const list = JSON.parse(localStorage.getItem(storageKey) || '[]');
    if (list.includes(movieId)) {
        alert(key === 'favorites' ? 'Already in Favorites' : 'Already in Watch Later');
        return;
    }
    list.push(movieId);
    localStorage.setItem(storageKey, JSON.stringify(list));
    alert(key === 'favorites' ? 'Added to Favorites' : 'Added to Watch Later');
}

function handleWatchTrailer(button, trailerUrl) {
    // If no trailer available, prompt user to provide a YouTube link
    if (!trailerUrl) {
        const userUrl = prompt('Trailer not found. Paste a YouTube link to play it (or Cancel):');
        if (!userUrl) return;
        trailerUrl = userUrl.trim();
        // update dataset for future
        try { button.dataset.trailer = trailerUrl; } catch (e) {}
        // Also attempt to update global movies array if present
        try {
            if (typeof movies !== 'undefined') {
                // find movie by id if dataset.movieId set
                const id = button.dataset.movieId;
                if (id) {
                    const m = movies.find(x => String(x.id) === String(id));
                    if (m) m.trailer = trailerUrl;
                }
            }
        } catch (e) {}
    }

    const embed = toYouTubeEmbed(trailerUrl);
    if (!embed) {
        alert('Unable to extract YouTube video ID from the provided link.');
        return;
    }

    openTrailerModal(embed);
}

function toYouTubeEmbed(url) {
    if (!url) return null;
    // support youtu.be/ID and youtube.com/watch?v=ID and embed urls
    try {
        const u = new URL(url, window.location.href);
        if (u.hostname.includes('youtu.be')) {
            return 'https://www.youtube.com/embed/' + u.pathname.slice(1) + '?autoplay=1';
        }
        if (u.hostname.includes('youtube.com')) {
            const v = u.searchParams.get('v');
            if (v) return 'https://www.youtube.com/embed/' + v + '?autoplay=1';
            // handle /embed/ID
            const parts = u.pathname.split('/');
            const idx = parts.indexOf('embed');
            if (idx >= 0 && parts[idx+1]) return 'https://www.youtube.com/embed/' + parts[idx+1] + '?autoplay=1';
        }
    } catch (e) {
        // fallback simple regex
        const m = url.match(/(?:v=|youtu\.be\/|embed\/)([A-Za-z0-9_-]{6,})/);
        if (m) return 'https://www.youtube.com/embed/' + m[1] + '?autoplay=1';
    }
    return null;
}

function openTrailerModal(embedUrl) {
    // create modal if not present
    let modal = document.getElementById('trailerModal');
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'trailerModal';
        modal.style.position = 'fixed';
        modal.style.top = '0';
        modal.style.left = '0';
        modal.style.width = '100%';
        modal.style.height = '100%';
        modal.style.background = 'rgba(0,0,0,0.85)';
        modal.style.display = 'flex';
        modal.style.alignItems = 'center';
        modal.style.justifyContent = 'center';
        modal.style.zIndex = '9999';
        modal.innerHTML = `
            <div style="position:relative; width:90%; max-width:900px;">
                <button id="closeTrailerBtn" style="position:absolute; right:-12px; top:-12px; z-index:10000; background:#fff; border-radius:50%; border:0; width:36px; height:36px; cursor:pointer;">&times;</button>
                <div style="background:#000; padding-top:56.25%; position:relative; overflow:hidden; border-radius:6px;">
                    <iframe id="trailerIframe" src="" style="position:absolute; top:0; left:0; width:100%; height:100%; border:0;" allow="autoplay; encrypted-media" allowfullscreen></iframe>
                </div>
            </div>`;
        document.body.appendChild(modal);

        document.getElementById('closeTrailerBtn').addEventListener('click', closeTrailerModal);
        modal.addEventListener('click', function(e) {
            if (e.target === modal) closeTrailerModal();
        });
    }

    const iframe = document.getElementById('trailerIframe');
    iframe.src = embedUrl;
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
}

function closeTrailerModal() {
    const modal = document.getElementById('trailerModal');
    if (!modal) return;
    const iframe = document.getElementById('trailerIframe');
    if (iframe) iframe.src = '';
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}
