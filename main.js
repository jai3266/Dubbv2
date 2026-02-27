// // simple scroll animation
// window.addEventListener("scroll", () => {
//   document.querySelector(".nav").classList.toggle(
//     "active",
//     window.scrollY > 50
//   );
// });

// // Horizontal scroll effect for projects
// const track = document.querySelector(".projects-track");

// window.addEventListener("wheel", (e) => {
//   if (track) {
//     track.scrollLeft += e.deltaY;
//   }
// });

// // LOADER REMOVE
// window.addEventListener("load", () => {
//   const loader = document.querySelector(".loader");
//   setTimeout(() => {
//     loader.style.opacity = "0";
//     loader.style.pointerEvents = "none";
//   }, 1200);
// });

// // SCROLL REVEAL
// const reveals = document.querySelectorAll(".reveal");

// window.addEventListener("scroll", () => {
//   reveals.forEach((el) => {
//     const top = el.getBoundingClientRect().top;
//     const trigger = window.innerHeight - 150;

//     if (top < trigger) {
//       el.classList.add("active");
//     }
//   });
// });

// // CUSTOM CURSOR
// const cursor = document.querySelector(".cursor");
// const dot = document.querySelector(".cursor-dot");

// window.addEventListener("mousemove", (e) => {
//   cursor.style.left = e.clientX + "px";
//   cursor.style.top = e.clientY + "px";

//   dot.style.left = e.clientX + "px";
//   dot.style.top = e.clientY + "px";
// });

// // PROJECT MODAL
// const modal = document.querySelector(".project-modal");
// const closeBtn = document.querySelector(".close-modal");

// document.querySelectorAll(".project-item").forEach((item) => {
//   item.addEventListener("click", () => {
//     modal.classList.add("active");

//     document.getElementById("modalTitle").innerText =
//       item.dataset.title;

//     document.getElementById("modalDesc").innerText =
//       item.dataset.desc;
//   });
// });

// closeBtn.addEventListener("click", () => {
//   modal.classList.remove("active");
// });


/* LOADER */
window.addEventListener("load", () => {
  const loader = document.querySelector(".loader");
  setTimeout(() => {
    loader.style.opacity = 0;
    loader.style.pointerEvents = "none";
  }, 1200);
});

/* REVEAL */
const reveals = document.querySelectorAll(".reveal");

window.addEventListener("scroll", () => {
  reveals.forEach(el => {
    if (el.getBoundingClientRect().top < window.innerHeight - 150) {
      el.classList.add("active");
    }
  });
});

/* CURSOR */
const cursor = document.querySelector(".cursor");
const dot = document.querySelector(".cursor-dot");

window.addEventListener("mousemove", e => {
  cursor.style.left = dot.style.left = e.clientX + "px";
  cursor.style.top = dot.style.top = e.clientY + "px";
});

/* PROJECT MODAL */
const modal = document.querySelector(".project-modal");
const closeBtn = document.querySelector(".close-modal");

document.querySelectorAll(".project-item").forEach(item => {
  item.addEventListener("click", () => {
    modal.classList.add("active");
    modal.querySelector("#modalTitle").innerText = item.dataset.title;
    modal.querySelector("#modalDesc").innerText = item.dataset.desc;
  });
});

closeBtn.addEventListener("click", () => {
  modal.classList.remove("active");
});
