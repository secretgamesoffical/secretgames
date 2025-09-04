document.addEventListener("DOMContentLoaded", () => {
  const pageContent = document.getElementById("page-content");
  const menuToggle = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links");

  // Hamburger menu toggle
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("show");
  });

  // Render page function
  function renderPage(hash) {
    pageContent.style.opacity = 0;

    setTimeout(() => {
      switch(hash) {
        case "#aboutus":
          document.title = "About Us - Secret Games";
          pageContent.innerHTML = `
            <div class="page-box">
              <h1 style="text-align:center;">About Us</h1>
              <p style="text-align:center;">
                Welcome to Secret Games.<br>
                Founded by <strong>Vpgamer101</strong> and Co-Founded by <strong>SharkyScriptZ</strong>.<br>
                We make games for <strong>YOU</strong> to enjoy, including Roblox games and real-world games!
              </p>

              <h2 style="text-align:center;">Our Team</h2>
              <div class="team-container">
                <div class="team-card">
                  <img src="https://tr.rbxcdn.com/30DAY-AvatarHeadshot-2AA1389F4D36F7DFE8BADF3E79F76CE1-Png/150/150/AvatarHeadshot/Webp/noFilter">
                  <h3>Founder</h3>
                  <p>Vpgamer101</p>
                </div>
                <div class="team-card">
                  <img src="https://tr.rbxcdn.com/30DAY-AvatarHeadshot-82FEF73D54A05423796515D2D5C61BE0-Png/150/150/AvatarHeadshot/Webp/noFilter">
                  <h3>Co-Founder</h3>
                  <p>SharkyScriptZ</p>
                </div>
                <div class="team-card">
                  <img src="https://tr.rbxcdn.com/30DAY-AvatarHeadshot-B7680C6B186DD79D063E994EFA626645-Png/150/150/AvatarHeadshot/Webp/noFilter">
                  <h3>Lead Developer</h3>
                  <p>DaJeremyPlayZ</p>
                </div>
                <div class="team-card">
                  <img src="https://tr.rbxcdn.com/30DAY-AvatarHeadshot-899C22C773F6FADC09C671A69E925D51-Png/150/150/AvatarHeadshot/Webp/noFilter">
                  <h3>Lead Developer</h3>
                  <p>Whatdoyouwant22111</p>
                </div>
              </div>

              <h2 style="text-align:center;">Looking for a job?</h2>
              <p style="text-align:center;">Check out <a href="#jobs" class="btn">Jobs</a></p>
            </div>`;
          break;

       _broadcast
        case "#jobs":
          document.title = "Jobs - Secret Games";
          pageContent.innerHTML = `
            <div class="page-box">
              <h1 style="text-align:center;">Looking for a Job?</h1>
              <p style="text-align:center;">Apply before they close!<br>Click the job title to apply.</p>

              <div class="job-list">
                <a href="https://example.com/developer-apply" target="_blank" class="btn">Developer</a>
                <a href="https://example.com/server-moderator-apply" target="_blank" class="btn">Server Moderator</a>
                <a href="https://example.com/in-game-moderator-apply" target="_blank" class="btn">In-Game Moderator</a>
              </div>
            </div>`;
          break;

        case "#hiring":
          document.title = "Hiring - Secret Games";
          pageContent.innerHTML = `
            <div class="page-box">
              <h1 style="text-align:center;">Need a Game or Website?</h1>
              <p style="text-align:center;">Email us now at <strong>help.secretgames@gmail.com</strong></p>
            </div>`;
          break;

        case "#games":
          document.title = "Games - Secret Games";
          pageContent.innerHTML = `
            <div class="page-box">
              <h1 style="text-align:center;">Our Games</h1>
              <ul class="games-list">
                <li><strong>🎮 Red Vs Blue Hide and Seek (Coming soon)</strong></li>
                <li><a href="https://example.com/pls-donate-s" target="_blank" class="btn">🎮 Pls Donate S</a></li>
                <li><a href="https://example.com/zombie-escape" target="_blank" class="btn">🎮 Zombie Escape</a></li>

              </ul>
            </div>`;
          break;

        case "#socials":
          document.title = "Socials - Secret Games";
          pageContent.innerHTML = `
            <div class="page-box">
              <h1 style="text-align:center;">Follow Us</h1>
              <div class="job-list">
                <a href="https://www.youtube.com/@SecretGamesOffical" target="_blank" class="btn">YouTube</a>
                <a href="https://www.roblox.com/groups/" target="_blank" class="btn">Roblox Group</a>
                <a href="https://www.roblox.com/users/" target="_blank" class="btn">Roblox Profile</a>
                <a href="https://twitter.com/" target="_blank" class="btn">Twitter</a>
                <a href="https://www.instagram.com/" target="_blank" class="btn">Instagram</a>
                <a href="https://discord.com/" target="_blank" class="btn">Discord</a>
              </div>
            </div>`;
          break;

        case "#support":
          document.title = "Support - Secret Games";
          pageContent.innerHTML = `
            <div class="page-box">
              <h1>Support</h1>
              <form id="support-form">
                <label>Email:</label>
                <input type="email" id="email" placeholder="you@example.com" required>
                <label>Type of Support:</label>
                <select id="support-type" required>
                  <option value="">-- Select --</option>
                  <option value="game">Game</option>
                  <option value="report">Report</option>
                  <option value="account">Account</option>
                </select>
                <div id="game-select" style="display:none;">
                  <label>Which Game?</label>
                  <select id="game-choice">
                    <option value="Red VS Blue">Red VS Blue</option>
                    <option value="Pls Donate S">Pls Donate S</option>
                  </select>
                </div>
                <label>Reason / Explanation:</label>
                <textarea id="reason" placeholder="Describe your issue..." required></textarea>
                <button type="submit">Submit Ticket</button>
              </form>
            </div>`;

          const supportType = document.getElementById("support-type");
          const gameSelect = document.getElementById("game-select");
          const form = document.getElementById("support-form");

          supportType.addEventListener("change", () => {
            gameSelect.style.display = supportType.value === "game" ? "block" : "none";
          });

          form.addEventListener("submit", e => {
            e.preventDefault();
            const email = document.getElementById("email").value;
            const type = supportType.value;
            const gameChoice = document.getElementById("game-choice")?.value || "N/A";
            const reason = document.getElementById("reason").value;
            const ticketId = "SG-" + Math.floor(100000 + Math.random() * 900000);

            const templateParams = { user_email: email, support_type: type, game_choice: gameChoice, reason, ticket_id: ticketId };

            // Send to support team
            emailjs.send("SecretGamesSupport", "template_cdo1834", templateParams);

            // Send confirmation to user
            emailjs.send("SecretGamesSupport", "template_irh8tk7", templateParams)
              .then(() => {
                alert(`✅ Support ticket submitted!\nTicket ID: ${ticketId}`);
                form.reset();
                gameSelect.style.display = "none";
              })
              .catch(err => {
                alert("❌ Failed to send support request.");
                console.error(err);
              });
          });
          break;

        default:
          document.title = "Secret Games";
          pageContent.innerHTML = `
            <h1>Welcome to Secret Games</h1>
            <p>Explore hidden adventures and mysteries!</p>`;
      }
      pageContent.style.opacity = 1;
    }, 200);
  }

  // Handle all link clicks
  document.body.addEventListener("click", e => {
    if (e.target.tagName === "A" && e.target.getAttribute("href")?.startsWith("#")) {
      e.preventDefault();
      const hash = e.target.getAttribute("href");
      location.hash = hash;
      renderPage(hash);
    }
  });

  // Initial load
  renderPage(location.hash || "#home");
});