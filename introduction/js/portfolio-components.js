function mountPortfolioComponent() {
    const container = document.getElementById("gallery-app");

    if (!window.Vue) {
        container.textContent = "This section could not load. Refresh the page to try again.";
        return null;
    }

    const { createApp } = Vue;

    const PhotoGallery = {
        data() {
            return {
                selected: null,
                photos: [
                    { src: "images/photo%20gallery/graduation%20pic%20in%20peace%20sign.jpg", alt: "Friends in blue graduation stoles posing with peace signs" },
                    { src: "images/photo%20gallery/photo_6061929718346356658_y.jpg", alt: "Personal gallery photo 2" },
                    { src: "images/photo%20gallery/photo_6091379858123460322_w.jpg", alt: "Personal gallery photo 3" },
                    { src: "images/photo%20gallery/photo_6091379858123460330_w.jpg", alt: "Personal gallery photo 4" },
                    { src: "images/photo%20gallery/photo_6134328616255427966_w.jpg", alt: "Personal gallery photo 5" },
                    { src: "images/photo%20gallery/photo_6134328616255428008_w.jpg", alt: "Personal gallery photo 6" },
                    { src: "images/photo%20gallery/photo_6201901083320323538_w.jpg", alt: "Personal gallery photo 7" },
                    { src: "images/photo%20gallery/photo_6204084391290539053_w.jpg", alt: "Personal gallery photo 8" },
                    { src: "images/photo%20gallery/photo_6204084391290539054_w.jpg", alt: "Personal gallery photo 9" },
                    { src: "images/photo%20gallery/photo_6204084391290539055_w.jpg", alt: "Personal gallery photo 10" },
                    { src: "images/photo%20gallery/photo_6204084391290539063_w.jpg", alt: "Personal gallery photo 11" },
                    { src: "images/photo%20gallery/photo_6204084391290539069_w.jpg", alt: "Personal gallery photo 12" },
                    { src: "images/photo%20gallery/photo_6204084391290539070_w.jpg", alt: "Personal gallery photo 13" },
                    { src: "images/photo%20gallery/photo_6204084391290539072_w.jpg", alt: "Personal gallery photo 14" },
                    { src: "images/photo%20gallery/photo_6204084391290539074_w.jpg", alt: "Personal gallery photo 15" },
                    { src: "images/photo%20gallery/photo_6204084391290539165_w.jpg", alt: "Personal gallery photo 16" },
                    { src: "images/photo%20gallery/photo_6208491976920254333_y.jpg", alt: "Personal gallery photo 17" },
                    { src: "images/photo%20gallery/photo_6210743776733938688_y.jpg", alt: "Personal gallery photo 18" },
                    { src: "images/photo%20gallery/photo_6303064150301067431_y.jpg", alt: "Personal gallery photo 19" },
                    { src: "images/photo%20gallery/photo_6320898147302968486_w.jpg", alt: "Personal gallery photo 20" },
                    { src: "images/photo%20gallery/photo_6320898147302968488_w.jpg", alt: "Personal gallery photo 21" },
                    { src: "images/photo%20gallery/photo_6323209505428148428_w.jpg", alt: "Personal gallery photo 22" },
                    { src: "images/photo%20gallery/photo_6323209505428148458_w.jpg", alt: "Personal gallery photo 23" },
                    { src: "images/photo%20gallery/photo_6323209505428148463_w.jpg", alt: "Personal gallery photo 24" },
                    { src: "images/photo%20gallery/photo_6327602617018075383_y.jpg", alt: "Personal gallery photo 25" },
                    { src: "images/photo%20gallery/photo_6327602617018075384_y.jpg", alt: "Personal gallery photo 26" }
                ]
            };
        },

        computed: {
            selectedIndex() {
                return this.photos.findIndex(
                    photo => photo.src === this.selected?.src
                );
            }
        },

        methods: {
            async open(photo) {
                this.selected = photo;

                await this.$nextTick();

                if (!this.$refs.preview.open) {
                    this.$refs.preview.showModal();
                }

                this.moveCursor();
            },

            previousPhoto() {
                const index =
                    (this.selectedIndex - 1 + this.photos.length)
                    % this.photos.length;

                this.selected = this.photos[index];
            },

            nextPhoto() {
                const index =
                    (this.selectedIndex + 1)
                    % this.photos.length;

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

                if (
                    cursor &&
                    this.$refs.cursorLayer &&
                    this.$refs.cursorLayer.contains(cursor)
                ) {
                    document.body.appendChild(cursor);
                }
            }
        },

        beforeUnmount() {
            this.restoreCursor();
        },

        template: `
            <div class="gallery-grid">

                <button
                    v-for="photo in photos"
                    :key="photo.src"
                    type="button"
                    class="gallery-card"
                    @click="open(photo)"
                >
                    <img
                        :src="photo.src"
                        :alt="photo.alt"
                        loading="lazy"
                    >
                </button>

            </div>

            <dialog
                ref="preview"
                class="gallery-preview"
                aria-label="Photo preview"
                @close="restoreCursor"
                @keydown.left.stop.prevent="previousPhoto"
                @keydown.right.stop.prevent="nextPhoto"
                @keydown.esc.stop
            >

                <div class="gallery-preview-header">

                    <form method="dialog">

                        <button
                            type="submit"
                            class="portfolio-button"
                        >
                            Close photo
                        </button>

                    </form>

                    <span
                        class="gallery-counter"
                        aria-live="polite"
                    >
                        {{ selectedIndex + 1 }} / {{ photos.length }}
                    </span>

                </div>

                <div
                    class="gallery-navigation"
                    v-if="selected"
                >

                    <button
                        type="button"
                        class="gallery-arrow"
                        aria-label="Previous photo"
                        @click="previousPhoto"
                    >
                        &#10094;
                    </button>

                    <figure>

                        <img
                            :src="selected.src"
                            :alt="selected.alt"
                        >

                    </figure>

                    <button
                        type="button"
                        class="gallery-arrow"
                        aria-label="Next photo"
                        @click="nextPhoto"
                    >
                        &#10095;
                    </button>

                </div>

                <p class="gallery-preview-hint">
                    Use the arrows to browse photos
                </p>

                <div
                    ref="cursorLayer"
                    class="gallery-cursor-layer"
                    aria-hidden="true"
                ></div>

            </dialog>
        `
    };

    const app = createApp(PhotoGallery);

    app.mount(container);

    return () => app.unmount();
}