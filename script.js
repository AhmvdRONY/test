 const pupils = document.querySelectorAll(".pupil");
      const lids = document.querySelectorAll(".lid");
      const eyes = document.querySelectorAll(".eye");

      document.addEventListener("mousemove", (e) => {
        pupils.forEach((pupil) => {
          const eyeRect = pupil.parentElement.getBoundingClientRect();
          const eyeX = eyeRect.left + eyeRect.width / 2;
          const eyeY = eyeRect.top + eyeRect.height / 2;
          const deltaX = e.clientX - eyeX;
          const deltaY = e.clientY - eyeY;
          const angle = Math.atan2(deltaY, deltaX);
          const distance = Math.min(10, Math.hypot(deltaX, deltaY) / 10);
          pupil.style.transform = `translate(${Math.cos(angle) * distance}px, ${
            Math.sin(angle) * distance
          }px)`;
        });
      });

      setInterval(() => {
        lids.forEach((lid) => {
          lid.style.transform = "scaleY(1)";
        });
        setTimeout(() => {
          lids.forEach((lid) => {
            lid.style.transform = "scaleY(0)";
          });
        }, 150);
      }, 4000);