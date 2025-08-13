document.addEventListener("click", function(e) {
  // Like
  if (e.target.closest(".btn-like")) {
    const card = e.target.closest(".card");
    const likeCount = card.querySelector(".like-count");
    const dislikeCount = card.querySelector(".dislike-count");
    let likes = parseInt(likeCount.textContent);
    let dislikes = parseInt(dislikeCount.textContent);

    if (!e.target.classList.contains("liked")) {
      likes++;
      e.target.classList.add("liked");
      const dislikeBtn = card.querySelector(".btn-dislike");
      if (dislikeBtn.classList.contains("disliked")) {
        dislikes--;
        dislikeBtn.classList.remove("disliked");
      }
    } else {
      likes--;
      e.target.classList.remove("liked");
    }
    likeCount.textContent = likes;
    dislikeCount.textContent = dislikes;
  }

  // Dislike
  if (e.target.closest(".btn-dislike")) {
    const card = e.target.closest(".card");
    const likeCount = card.querySelector(".like-count");
    const dislikeCount = card.querySelector(".dislike-count");
    let likes = parseInt(likeCount.textContent);
    let dislikes = parseInt(dislikeCount.textContent);

    if (!e.target.classList.contains("disliked")) {
      dislikes++;
      e.target.classList.add("disliked");
      const likeBtn = card.querySelector(".btn-like");
      if (likeBtn.classList.contains("liked")) {
        likes--;
        likeBtn.classList.remove("liked");
      }
    } else {
      dislikes--;
      e.target.classList.remove("disliked");
    }
    likeCount.textContent = likes;
    dislikeCount.textContent = dislikes;
  }

  // Toggle komentar
  if (e.target.closest(".btn-comment-toggle")) {
    const card = e.target.closest(".card");
    const commentSection = card.querySelector(".comment-section");
    commentSection.style.display =
      commentSection.style.display === "none" ? "block" : "none";
  }

  // Kirim komentar
  if (e.target.closest(".btn-send-comment")) {
    const card = e.target.closest(".card");
    const input = card.querySelector(".comment-input");
    const list = card.querySelector(".comment-list");
    const text = input.value.trim();
    if (text) {
      const li = document.createElement("li");
      li.textContent = text;
      list.appendChild(li);
      input.value = "";
    }
  }
});
