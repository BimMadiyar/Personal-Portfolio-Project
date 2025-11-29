(function () {
        const MEMBER_MAP = {
          "index.html": {
            short: "Team",
            full: "Team Portfolio",
            avatar:
              "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200'><rect width='100%' height='100%' fill='%237b3cff'/><text x='50%' y='50%' font-family='Quicksand' font-size='90' fill='white' text-anchor='middle' dominant-baseline='middle'>T</text></svg>",
          },

          "madiyar.html": {
            short: "Madiyar",
            full: "Bimuratov Madiyar",
            avatar: "images/avatars/Madiyar.jpg",
          },
          "aisha.html": {
            short: "Aisha",
            full: "Kenzhebayeva Aisha",
            avatar: "images/avatars/Aisha.jpg",
          },
          "agadil.html": {
            short: "Agadil",
            full: "Kultayev Agadil",
            avatar: "images/avatars/Agadil.jpg",
          },
          "azamat.html": {
            short: "Zharas",
            full: "Zharas Azamat",
            avatar: "images/avatars/Zharas.jpg",
          },
        };

        const btn = document.querySelector(".member-btn");
        const img = btn.querySelector("img");
        const spans = btn.querySelectorAll("span");

        const path = location.pathname.split("/").pop().toLowerCase();
        const key = MEMBER_MAP[path] ? path : "madiyar.html";
        const data = MEMBER_MAP[key];

        spans[0].textContent = data.full;
        img.src = data.avatar;
      })();

      document.getElementById("memberSelectorBtn").onclick = () => {
        document.getElementById("memberList").classList.toggle("show");
      };
      // scroll reveal animation
      const revealElements = document.querySelectorAll(".reveal");

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("active");
            }
          });
        },
        { threshold: 0.2 }
      );

      revealElements.forEach((el) => observer.observe(el));