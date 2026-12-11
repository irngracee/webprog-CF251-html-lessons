function mountPortfolioComponent() {
    const container = document.getElementById("gallery-app");

    if (!window.Vue) {
        container.textContent = "Photo Gallery could not load.";
        return null;
    }

    const { createApp } = Vue;

    const PhotoGallery = {
        data() {
            return {
                activeAlbum: null,
                selected: null,

                albums: [
                    {
                        id: "family",
                        number: "01",
                        title: "Family",
                        description: "The people I call home.",
                        cover: "coverpic.jpg",

                        photos: [
                            "coverpic.jpg",
                            "photo_6174969933268634638_y.jpg",
                            "photo_6174969933268634674_y.jpg",
                            "photo_6244259322100040121_y.jpg",
                            "photo_6244259322100040123_y.jpg",
                            "photo_6244259322100040135_y.jpg",
                            "photo_6244259322100040193_y.jpg",
                            "photo_6244259322100040217_y.jpg"
                        ]
                    },

                    {
                        id: "friends",
                        number: "02",
                        title: "Friends",
                        description: "Life is better with them.",
                        cover: "graduation pic in peace sign.jpg",

                        photos: [
                            "graduation pic in peace sign.jpg",
                            "photo_6061929718346356658_y.jpg",
                            "photo_6091379858123460322_w.jpg",
                            "photo_6091379858123460330_w.jpg",
                            "photo_6134328616255427966_w.jpg",
                            "photo_6134328616255428008_w.jpg",
                            "photo_6174969933268634642_y.jpg",
                            "photo_6174969933268634643_y.jpg",
                            "photo_6174969933268634644_y.jpg",
                            "photo_6201901083320323538_w.jpg",
                            "photo_6204084391290539053_w.jpg",
                            "photo_6204084391290539054_w.jpg",
                            "photo_6204084391290539055_w.jpg",
                            "photo_6204084391290539063_w.jpg",
                            "photo_6204084391290539069_w.jpg",
                            "photo_6204084391290539070_w.jpg",
                            "photo_6204084391290539072_w.jpg",
                            "photo_6204084391290539074_w.jpg",
                            "photo_6204084391290539165_w.jpg",
                            "photo_6208491976920254333_y.jpg",
                            "photo_6210743776733938688_y.jpg",
                            "photo_6303064150301067431_y.jpg",
                            "photo_6314449150825056221_y.jpg",
                            "photo_6320898147302968486_w.jpg",
                            "photo_6320898147302968488_w.jpg",
                            "photo_6323209505428148428_w.jpg",
                            "photo_6323209505428148458_w.jpg",
                            "photo_6323209505428148463_w.jpg",
                            "photo_6327602617018075383_y.jpg",
                            "photo_6327602617018075384_y.jpg"
                        ]
                    }
                ]
            };
        },

        computed: {
            currentAlbum() {
                return this.albums.find(album => album.id === this.activeAlbum);
            },

            photos() {
                if (!this.currentAlbum) return [];

                return this.currentAlbum.photos.map((file, index) => ({
                    src: this.imagePath(this.currentAlbum.id, file),
                    alt: this.currentAlbum.title + " photo " + (index + 1)
                }));
            },

            selectedIndex() {
                return this.photos.findIndex(photo => photo.src === this.selected?.src);
            }
        },

        methods: {
            imagePath(folder, file) {
                return "images/" + folder + "/" + encodeURIComponent(file);
            },

            openAlbum(album) {
                this.activeAlbum = album.id;
                this.selected = null;

                this.$nextTick(() => {
                    const modalBody = document.querySelector("#infoPanel .modal-body");

                    if (modalBody) modalBody.scrollTop = 0;
                });
            },

            backToAlbums() {
                this.activeAlbum = null;
                this.selected = null;

                this.$nextTick(() => {
                    const modalBody = document.querySelector("#infoPanel .modal-body");

                    if (modalBody) modalBody.scrollTop = 0;
                });
            },

            async open(photo) {
                this.selected = photo;

                await this.$nextTick();

                if (!this.$refs.preview.open) {
                    this.$refs.preview.showModal();
                }

                this.moveCursor();
            },

            previousPhoto() {
                if (!this.photos.length) return;

                const index = (this.selectedIndex - 1 + this.photos.length) % this.photos.length;

                this.selected = this.photos[index];
            },

            nextPhoto() {
                if (!this.photos.length) return;

                const index = (this.selectedIndex + 1) % this.photos.length;

                this.selected = this.photos[index];
            },

            moveCursor() {
                const cursor = document.getElementById("sparkleCursor");

                if (cursor && this.$refs.cursorLayer) {
                    this.$refs.cursorLayer.appendChild(cursor);
                }
            },

            restoreCursor() {
                const cursor = document.getElementById("sparkleCursor");

                if (cursor && this.$refs.cursorLayer && this.$refs.cursorLayer.contains(cursor)) {
                    document.body.appendChild(cursor);
                }
            }
        },

        beforeUnmount() {
            this.restoreCursor();
        },

        template: `
            <div v-if="!activeAlbum">

                <p class="album-intro">
                    A collection of little moments with the people who make my life special.
                </p>

                <div class="album-grid">

                    <button v-for="album in albums" :key="album.id"
                        type="button" class="album-card" @click="openAlbum(album)">

                        <span class="album-cover">
                            <img :src="imagePath(album.id, album.cover)" :alt="album.title + ' album cover'">
                        </span>

                        <span class="album-information">

                            <span class="album-number">
                                ALBUM {{ album.number }}
                            </span>

                            <span class="album-title">
                                {{ album.title }}
                            </span>

                            <span class="album-description">
                                {{ album.description }}
                            </span>

                            <span class="album-count">
                                {{ album.photos.length }} PHOTOS
                            </span>

                            <span class="album-open">
                                OPEN ALBUM
                                <i class="bi bi-arrow-up-right" aria-hidden="true"></i>
                            </span>

                        </span>

                    </button>

                </div>

                <p class="album-footer">
                    Some moments deserve to be kept forever. ♡
                </p>

            </div>

            <div v-else>

                <button type="button" class="portfolio-button album-back" @click="backToAlbums">
                    <i class="bi bi-arrow-left" aria-hidden="true"></i>
                    Back to Albums
                </button>

                <div class="album-heading">

                    <span>{{ currentAlbum.number }} / ALBUM COLLECTION</span>

                    <h2>{{ currentAlbum.title }}.</h2>

                    <p>{{ currentAlbum.description }}</p>

                    <span>{{ photos.length }} PHOTOS</span>

                </div>

                <div class="gallery-grid">

                    <button v-for="photo in photos" :key="photo.src"
                        type="button" class="gallery-card" @click="open(photo)">

                        <img :src="photo.src" :alt="photo.alt" loading="lazy">

                    </button>

                </div>

            </div>

            <dialog ref="preview" class="gallery-preview"
                aria-label="Photo preview"
                @close="restoreCursor"
                @keydown.left.stop.prevent="previousPhoto"
                @keydown.right.stop.prevent="nextPhoto"
                @keydown.esc.stop>

                <div class="gallery-preview-header">

                    <form method="dialog">
                        <button type="submit" class="portfolio-button">
                            Close photo
                        </button>
                    </form>

                    <span class="gallery-counter" aria-live="polite">
                        {{ selectedIndex + 1 }} / {{ photos.length }}
                    </span>

                </div>

                <div class="gallery-navigation" v-if="selected">

                    <button type="button" class="gallery-arrow"
                        aria-label="Previous photo" @click="previousPhoto">
                        &#10094;
                    </button>

                    <figure>
                        <img :src="selected.src" :alt="selected.alt">
                    </figure>

                    <button type="button" class="gallery-arrow"
                        aria-label="Next photo" @click="nextPhoto">
                        &#10095;
                    </button>

                </div>

                <p class="gallery-preview-hint">
                    Use the arrows to browse photos
                </p>

                <div ref="cursorLayer" class="gallery-cursor-layer" aria-hidden="true"></div>

            </dialog>
        `
    };

    const app = createApp(PhotoGallery);

    app.mount(container);

    return () => app.unmount();
}

function mountGuestBookComponent() {

    const container = document.getElementById("guestbook-app");

    if (!container) {
        return null;
    }

    if (!window.Vue) {
        container.textContent = "Guest Book could not load.";
        return null;
    }

    const { createApp } = Vue;

    const GuestBook = {

        data() {
            return {
                name: "",
                message: "",
                entries: [],
                feedback: "",
                storageKey: "igg_guestbook_entries"
            };
        },

        mounted() {

            try {
                const savedEntries = localStorage.getItem(
                    this.storageKey
                );

                if (savedEntries) {
                    const parsed = JSON.parse(savedEntries);

                    if (Array.isArray(parsed)) {
                        this.entries = parsed;
                    }
                }
            } catch (error) {
                this.feedback = "Saved notes could not be loaded.";
            }

        },

        methods: {

            addEntry() {

                if (!this.message.trim()) {
                    this.feedback = "Please write a message first.";
                    return;
                }

                if (
                    this.name.length > 50 ||
                    this.message.length > 500
                ) {
                    this.feedback = "Please shorten your entry.";
                    return;
                }

                const entry = {
                    id: Date.now() + "-" + Math.random().toString(36).slice(2),
                    name: this.name.trim() || "Anonymous",
                    message: this.message.trim(),
                    date: new Date().toLocaleDateString("en-PH", {
                        year: "numeric",
                        month: "long",
                        day: "numeric"
                    })
                };

                const updatedEntries = [
                    entry,
                    ...this.entries
                ];

                try {

                    localStorage.setItem(
                        this.storageKey,
                        JSON.stringify(updatedEntries)
                    );

                    this.entries = updatedEntries;

                    this.name = "";
                    this.message = "";

                    this.feedback =
                        "Thank you for leaving a lovely note!";

                } catch (error) {

                    this.feedback =
                        "Your note could not be saved. Please try again.";

                }

            }

        },

        template: `

            <section class="guestbook">

                <p class="guestbook-intro">
                    Before you go, leave a little piece of yourself here.
                    Your thoughts, kind words, and little messages
                    are always welcome.
                </p>

                <form
                    class="guestbook-form"
                    @submit.prevent="addEntry"
                >

                    <h2>Leave me a note ♡</h2>

                    <p class="guestbook-form-description">
                        A little message can make someone's day.
                    </p>

                    <label for="guestName">
                        YOUR NAME (OPTIONAL)
                    </label>

                    <input
                        type="text"
                        id="guestName"
                        v-model.trim="name"
                        placeholder="Your name or nickname"
                        maxlength="50"
                    >

                    <label for="guestMessage">
                        YOUR MESSAGE
                    </label>

                    <textarea
                        id="guestMessage"
                        v-model.trim="message"
                        placeholder="Write something lovely..."
                        rows="5"
                        maxlength="500"
                        required
                    ></textarea>

                    <span class="guestbook-character-count">
                        {{ message.length }} / 500
                    </span>

                    <button
                        type="submit"
                        class="guestbook-submit"
                        :disabled="!message.trim()"
                    >
                        SIGN THE GUEST BOOK

                        <i class="bi bi-send"></i>
                    </button>

                    <p
                        v-if="feedback"
                        class="guestbook-feedback"
                        role="status"
                    >
                        {{ feedback }}
                    </p>

                    <p class="guestbook-storage-note">
                        Notes are saved in this browser only.
                    </p>

                </form>

                <div class="guestbook-heading">

                    <h2>Little notes from you.</h2>

                    <span>
                        {{ entries.length }}
                        {{ entries.length === 1 ? "ENTRY" : "ENTRIES" }}
                    </span>

                </div>

                <div
                    v-if="entries.length === 0"
                    class="guestbook-empty"
                >

                    <i class="bi bi-envelope-paper-heart"></i>

                    <h3>No notes yet.</h3>

                    <p>Be the first to leave a little message!</p>

                </div>

                <transition-group
                    name="guest-note"
                    tag="div"
                    class="guestbook-grid"
                >

                    <article
                        v-for="entry in entries"
                        :key="entry.id"
                        class="guestbook-note"
                    >

                        <i class="bi bi-heart guestbook-heart"></i>

                        <h3>{{ entry.name }}</h3>

                        <p>{{ entry.message }}</p>

                        <span>{{ entry.date }}</span>

                    </article>

                </transition-group>

                <p class="guestbook-footer">
                    Thank you for visiting my little corner
                    of the internet. ♡
                </p>

            </section>

        `

    };

    const app = createApp(GuestBook);

    app.mount(container);

    return () => app.unmount();

}