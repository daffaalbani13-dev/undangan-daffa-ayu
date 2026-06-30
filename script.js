fetch('data.json')
    .then(r => r.json())
    .then(data => {
        document.title = data.meta.title;
        document.querySelector('meta[name="theme-color"]').content = data.meta.themeColor;

        heroTitle.textContent = data.cover.heroTitle;
        pageTitle.textContent = data.cover.heroTitle;
        coverSubtitle.textContent = data.cover.heroSubtitle;
        metaDescription.textContent = data.meta.description;
        metaDescription2.textContent = data.meta.description;
        dateLabel.textContent = data.cover.dateLabel;

        groomName.textContent = data.couple.groom.name;
        groomParents.textContent = data.couple.groom.parents;
        brideName.textContent = data.couple.bride.name;
        brideParents.textContent = data.couple.bride.parents;

        akadTime.textContent = data.event.akad.time;
        akadVenue.textContent = data.event.akad.venue;
        akadAddress.textContent = data.event.akad.address;
        receptionTime.textContent = data.event.reception.time;
        receptionVenue.textContent = data.event.reception.venue;
        receptionAddress.textContent = data.event.reception.address;

        mapsLink.href = data.maps.googleMapsUrl;

        const waText = encodeURIComponent('Halo, saya ingin konfirmasi kehadiran untuk undangan pernikahan ini.');
        const waUrl = 'https://wa.me/' + data.rsvp.contact.replace(/\D/g, '') + '?text=' + waText;
        waLink.href = waUrl;
        waLink2.href = waUrl;
        rsvpMessage.textContent = data.rsvp.message;
        quoteText.textContent = data.quotes[0];

        storyList.innerHTML = data.story.map(s => `
      <div class="timeline-item">
        <div class="timeline-year">${s.year}</div>
        <div style="color: #cccccc; font-size:0.9rem; font-weight:300;">${s.text}</div>
      </div>
    `).join('');

        galleryGrid.innerHTML = data.gallery.map(src => `
      <img src="${src}" alt="Galeri pernikahan" loading="lazy">
    `).join('');

        giftList.innerHTML = data.gift.bank.map(b => `
      <div class="gift-card">
        <strong style="color:#aa7c11; font-size:1.1rem; font-weight:600; font-family:'Cormorant Garamond', serif;">${b.name}</strong><br>
        <span style="font-size:0.85rem; color:#555555; display:block; margin:2px 0 6px; font-weight:500;">${b.accountName}</span>
        <strong style="letter-spacing:1px; color:#1a1a1a; font-size:1.05rem;">${b.accountNumber}</strong>
      </div>
    `).join('');

        const coverWrapper = document.getElementById('coverWrapper');
        const bgMusic = document.getElementById('bgMusic');
        const musicToggle = document.getElementById('musicToggle');

        const openInvite = () => {
            coverWrapper.classList.add('open');
            bgMusic.play().catch(() => { });
            musicToggle.textContent = 'Audio: On';
            triggerScrollAnimation();

            setTimeout(() => {
                coverWrapper.classList.add('hidden');
            }, 1200);
        };

        document.getElementById('openInvite').addEventListener('click', openInvite);

        musicToggle.addEventListener('click', () => {
            if (bgMusic.paused) {
                bgMusic.play().catch(() => { });
                musicToggle.textContent = 'Audio: On';
            } else {
                bgMusic.pause();
                musicToggle.textContent = 'Audio: Off';
            }
        });

        const target = new Date(data.event.date).getTime();
        const tick = () => {
            const now = Date.now();
            const diff = Math.max(0, target - now);
            const d = Math.floor(diff / 86400000);
            const h = Math.floor(diff % 86400000 / 3600000);
            const m = Math.floor(diff % 3600000 / 60000);
            const s = Math.floor(diff % 60000 / 1000);
            countdown.innerHTML = `
        <div><strong>${d}</strong><span>Hari</span></div>
        <div><strong>${h}</strong><span>Jam</span></div>
        <div><strong>${m}</strong><span>Menit</span></div>
        <div><strong>${s}</strong><span>Detik</span></div>
      `;
        };
        tick();
        setInterval(tick, 1000);

        function triggerScrollAnimation() {
            const options = { threshold: 0.05, rootMargin: "0px 0px -20px 0px" };
            const observer = new IntersectionObserver(function (entries, observer) {
                entries.forEach(entry => {
                    if (!entry.isIntersecting) return;
                    entry.target.classList.add('appear');
                    observer.unobserve(entry.target);
                });
            }, options);

            document.querySelectorAll('.fade-in').forEach(fader => {
                observer.observe(fader);
            });
        }
    });