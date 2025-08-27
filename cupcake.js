document.addEventListener("DOMContentLoaded", () => {
  const button = document.getElementById("startButton");
  const container1 = document.getElementById("pictureContainer1");
  const container2 = document.getElementById("pictureContainer2");
  const container3 = document.getElementById("pictureContainer3");
  const nextButton = document.getElementById("nextButton");
  const secondPlate = document.getElementById("secondPlate");
  const topTitle = document.getElementById("topTitle");

  const container4 = document.getElementById("pictureContainer4");
  const container5 = document.getElementById("pictureContainer5");
  const container6 = document.getElementById("pictureContainer6");

  const prevButton = document.getElementById("prevButton");

  // New elements for final text
  const nextTextButton = document.getElementById("nextTextButton");
  const finalTextContainer = document.getElementById("finalTextContainer");

  // ===== Modal Feature for Images =====
  const modal = document.getElementById("imageModal");
  const modalImg = document.getElementById("modalImage");
  const modalCaption = document.getElementById("modalCaption");
  const closeBtn = document.querySelector(".modal .close");
  

  // When any image with class "picture-design" is clicked
  document.querySelectorAll(".picture-design").forEach(img => {
    img.addEventListener("click", () => {
      modal.style.display = "block";
      modalImg.src = img.src;
      modalCaption.innerHTML = img.alt;
    });
  });

  // Close modal on X click
  closeBtn.addEventListener("click", () => {
    modal.style.display = "none";
  });

  // Close modal if clicking outside the image
  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      modal.style.display = "none";
    }
  });

  

  button.addEventListener("click", () => {
    button.classList.add("fade-out");

    setTimeout(() => {
      button.style.display = "none";
      container1.classList.remove("hidden");
      container1.classList.add("show");

      topTitle.classList.add("visible");

      setTimeout(() => {
        container2.classList.remove("hidden");
        container2.classList.add("show");

        setTimeout(() => {
          container3.classList.remove("hidden");
          container3.classList.add("show");

          setTimeout(() => {
            nextButton.style.display = "block";
          }, 1000);
        }, 1000);
      }, 1000);
    }, 1000);
  });

  nextButton.addEventListener("click", () => {
    // Hide first plate
    document.querySelector(".PictureContainerPlate").style.display = "none";

    // Show second plate
    secondPlate.style.display = "block";

    // Swap titles
    topTitle.style.display = "none";
    const topTitle2 = document.getElementById("topTitle2");
    topTitle2.style.display = "block";
    setTimeout(() => {
      topTitle2.classList.add("visible");
    }, 100);

    // Animate new containers
    setTimeout(() => {
      container4.classList.remove("hidden");
      container4.classList.add("show");

      setTimeout(() => {
        container5.classList.remove("hidden");
        container5.classList.add("show");

        setTimeout(() => {
          container6.classList.remove("hidden");
          container6.classList.add("show");

          // Show the prev button after all are visible
          prevButton.style.display = "block";

          // Show the new nextTextButton after all animations
          nextTextButton.style.display = "block";
        }, 1000);
      }, 1000);
    }, 100);

    // Hide the next button
    nextButton.style.display = "none";
  });

  prevButton.addEventListener("click", () => {
    // Hide second plate
    secondPlate.style.display = "none";

    // Show first plate again
    const firstPlate = document.querySelector(".PictureContainerPlate");
    firstPlate.style.display = "block";

    // Reset second title
    const topTitle2 = document.getElementById("topTitle2");
    topTitle2.classList.remove("visible");
    topTitle2.style.display = "none";

    // Bring back first title
    topTitle.style.display = "block";
    setTimeout(() => {
      topTitle.classList.add("visible");
    }, 100);

    // Animate first set of containers again
    setTimeout(() => {
      container1.classList.remove("hidden");
      container1.classList.add("show");

      setTimeout(() => {
        container2.classList.remove("hidden");
        container2.classList.add("show");

        setTimeout(() => {
          container3.classList.remove("hidden");
          container3.classList.add("show");

          // Show Next again
          nextButton.style.display = "block";
        }, 1000);
      }, 1000);
    }, 100);

    // Hide Prev again
    prevButton.style.display = "none";

    // Hide text button just in case
    nextTextButton.style.display = "none";
  });

  nextTextButton.addEventListener("click", () => {
    // Hide all picture containers

    document.querySelectorAll('.PictureContainerPlate').forEach(el => {
      el.style.display = "none";
    });

    // Hide titles and buttons
    topTitle.style.display = "none";
    const topTitle2 = document.getElementById("topTitle2");
    topTitle2.style.display = "none";
    nextButton.style.display = "none";
    prevButton.style.display = "none";
    nextTextButton.style.display = "none";


    // Show the entire textplate container
    document.querySelector(".textplate-container").style.display = "block";


    // Show final text container
    finalTextContainer.classList.remove("hidden");
    finalTextContainer.classList.add("show");
  });
});
