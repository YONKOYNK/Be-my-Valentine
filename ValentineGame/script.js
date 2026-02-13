
        const img_ours = document.querySelector(".imgOurs");
        const btn_yes = document.querySelector(".yes");
        const btn_no = document.querySelector(".no");
        const h1_title = document.querySelector("h1");
        const card = document.querySelector(".card");
        const choices_div = document.querySelector(".choices");
        const sadBear = document.querySelector(".sadBear");

        btn_no.addEventListener("mouseover", () => {
            btn_no.style.position = "fixed";
            
            const randomX = Math.random() * (window.innerWidth - btn_no.offsetWidth);
            const randomY = Math.random() * (window.innerHeight - btn_no.offsetHeight);
            
            btn_no.style.left = `${randomX}px`;
            btn_no.style.top = `${randomY}px`;
        });

        btn_yes.addEventListener("click", () => {

            sadBear.src = ("./images/BearLoved.gif")
            confetti({
                particleCount: 200, 
                spread: 90,         
                origin: { y: 0.5 },
                colors: ['#ff4757', '#ff6b81', '#ffffff'] 
            });

            choices_div.style.display = "none";

            h1_title.textContent = "I knew itttttt ! 😍";
            img_ours.src = "./images/img2.png";
            
            img_ours.style.transform = "scale(1.1)";
            setTimeout(() => img_ours.style.transform = "scale(1)", 300);

            let p = document.createElement("p");
            p.classList.add("final-message");
            p.textContent = "Waittttttt i gotta give you something before you go...";
            card.appendChild(p);

            setTimeout(() => {
                img_ours.src = "./images/imgFinal.gif";
                p.innerHTML = "<strong>Here is all the info you need:</strong><br><br> 📸 Insta: NAME <br> 👻 Snapchat: NAME <br><br> <em>Add me!</em> ✨";
            }, 5000);
        });