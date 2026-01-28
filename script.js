let screenIndex = 0;
let personaPoints = {
  communicator: 0,
  builder: 0,
  analyst: 0,
  explorer: 0,
  helper: 0
};

const screens = document.querySelectorAll('.screen');

function nextScreen() {
  screens[screenIndex].classList.remove('active');
  screenIndex++;
  screens[screenIndex].classList.add('active');
}

function choose(persona) {
  personaPoints[persona]++;
  nextScreen();
}

function getTopPersona() {
  return Object.keys(personaPoints).reduce((a, b) =>
    personaPoints[a] > personaPoints[b] ? a : b
  );
}

function showCTA() {
  screens[screenIndex].classList.remove('active');
  screenIndex++;
  screens[screenIndex].classList.add('active');
}

const resultScreen = document.getElementById("screen-result");
resultScreen.addEventListener("transitionstart", () => {
  const persona = getTopPersona();
  const title = document.getElementById("persona-title");
  const desc = document.getElementById("persona-desc");
  const img = document.getElementById("persona-img");

  const personaData = {
    communicator: {
      title: "THE COMMUNICATOR",
      desc: "You're social, expressive, and shine in people-facing roles.",
      img: "assets/persona-communicator.png"
    },
    builder: {
      title: "THE BUILDER",
      desc: "You learn by doing and love hands-on roles.",
      img: "assets/persona-builder.png"
    },
    explorer: {
      title: "THE EXPLORER",
      desc: "You're curious, adaptive, and always discovering.",
      img: "assets/persona-explorer.png"
    },
    analyst: {
      title: "THE ANALYST",
      desc: "You're calm, logical, and detail-driven.",
      img: "assets/persona-analyst.png"
    },
    helper: {
      title: "THE HELPER",
      desc: "You love helping people and making lives better.",
      img: "assets/persona-helper.png"
    }
  };

  title.innerText = personaData[persona].title;
  desc.innerText = personaData[persona].desc;
  img.src = personaData[persona].img;
});
