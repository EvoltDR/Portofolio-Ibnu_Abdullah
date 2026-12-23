// Penampil foto layar penuh.
const viewer = {
  photos: [],
  index: 0,

  show(index) {
    this.index = (index + this.photos.length) % this.photos.length;
    const { src, alt } = this.photos[this.index];
    document.getElementById("viewer-image").src = src;
    document.getElementById("viewer-image").alt = alt;
    document.getElementById("viewer-caption").textContent =
      this.photos.length > 1 ? `${alt} (${this.index + 1}/${this.photos.length})` : alt;
  },

  open(photos, index) {
    this.photos = photos;
    for (const id of ["viewer-prev", "viewer-next"]) document.getElementById(id).hidden = photos.length < 2;
    this.show(index);
    document.getElementById("viewer").showModal();
  },

  init() {
    const dialog = document.getElementById("viewer");
    document.getElementById("viewer-prev").addEventListener("click", () => this.show(this.index - 1));
    document.getElementById("viewer-next").addEventListener("click", () => this.show(this.index + 1));
    document.getElementById("viewer-close").addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", (event) => { if (event.target === dialog) dialog.close(); });
    dialog.addEventListener("keydown", (event) => {
      if (event.key === "ArrowLeft") this.show(this.index - 1);
      if (event.key === "ArrowRight") this.show(this.index + 1);
    });
  },
};
