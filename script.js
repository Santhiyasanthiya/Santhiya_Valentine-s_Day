document.addEventListener("DOMContentLoaded", () => {

  const noBtn = document.getElementById("noBtn");
  const yesBtn = document.getElementById("yesBtn");
  const mainContent = document.getElementById("mainContent");
  const imageContainer = document.getElementById("imageContainer");
  const videoContainer = document.getElementById("videoContainer");
  const loveVideo = document.getElementById("loveVideo");
  const hearts = document.getElementById("hearts");
  const bgMusic = document.getElementById("bgMusic");
  const imageMusic = document.getElementById("imageMusic");
  const backBtn = document.getElementById("backBtn");

  /* Start bg music after first click */
  document.addEventListener("click", () => {
    if (bgMusic.paused) {
      bgMusic.volume = 0.6;
      bgMusic.play();
    }
  }, { once: true });

  /* Heart animation */
  const heartEmojis = ["❤️","💖","💕","💝"];
  let heartInterval = setInterval(() => {
    const heart = document.createElement("span");
    heart.innerText = heartEmojis[Math.floor(Math.random()*heartEmojis.length)];
    heart.style.left = Math.random()*100 + "vw";
    heart.style.animationDuration = 3 + Math.random()*3 + "s";
    hearts.appendChild(heart);
    setTimeout(()=>heart.remove(),6000);
  },300);

  function stopHearts(){
    clearInterval(heartInterval);
    hearts.style.display="none";
  }

  /* No button escape */
  document.addEventListener("mousemove",(e)=>{
    const rect=noBtn.getBoundingClientRect();
    const dx=Math.abs(e.clientX-(rect.left+rect.width/2));
    const dy=Math.abs(e.clientY-(rect.top+rect.height/2));
    if(dx<80 && dy<50){
      const moveX=Math.random()*60-30;
      const moveY=Math.random()*40-20;
      noBtn.style.transform=`translate(${moveX}px,${moveY}px)`;
    }
  });

  /* YES CLICK */
  yesBtn.addEventListener("click",()=>{
    stopHearts();
    mainContent.style.display="none";
    videoContainer.style.display="none";
    imageContainer.style.display="block";

    bgMusic.pause();
    imageMusic.volume=0.7;
    imageMusic.play();

    const images=[
      "https://img.freepik.com/free-photo/young-couple-together-walking-autumn-park_1303-26183.jpg",
      "https://i.pinimg.com/736x/10/26/75/102675e051e3c445a50c5e6b4773f61e.jpg",
      "https://i.pinimg.com/736x/5b/69/af/5b69af310f6a781e41042ce4f7cf1000.jpg",
      "https://images.pexels.com/photos/1024984/pexels-photo-1024984.jpeg",
      "https://thumbs.dreamstime.com/b/couple-love-sunset-sea-119913983.jpg"
    ];

    images.forEach(src=>{
      const img=document.createElement("img");
      img.src=src;
      img.style.left=Math.random()*85+"vw";
      img.style.top=Math.random()*85+"vh";
      imageContainer.appendChild(img);
    });
  });

  /* NO CLICK */
  noBtn.addEventListener("click",()=>{
    stopHearts();
    mainContent.style.display="none";
    imageContainer.style.display="none";
    videoContainer.style.display="block";

    bgMusic.pause();
    imageMusic.pause();

    loveVideo.muted=false;
    loveVideo.play();
  });

  /* BACK */
  backBtn.addEventListener("click",()=>{
    imageContainer.style.display="none";
    mainContent.style.display="block";
    imageMusic.pause();
    bgMusic.play();
  });

});
