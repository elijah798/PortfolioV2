let index = 0,
    interval = 1000;

const rand = (min, max) => 
  Math.floor(Math.random() * (max - min + 1)) + min;

const animate = star => {
  star.style.setProperty("--star-left", `${rand(-10, 100)}%`);
  star.style.setProperty("--star-top", `${rand(-40, 80)}%`);

  star.style.animation = "none";
  star.offsetHeight;
  star.style.animation = "";
}

for(const star of document.getElementsByClassName("fancy-stars")) {
  setTimeout(() => {
    animate(star);
    
    setInterval(() => animate(star), 1000);
  }, index++ * (interval / 3))
}

//grab json from js folder and parse json

const projectjson = 'js/projects.json';
fetch(projectjson)
.then(function(response) {
  return response.json();
}
)
.then(function(json) {
  console.log(json);
  const projects = json['projects'];
  for (let i = 0; i < projects.length; i++) {
    let project = projects[i];
    let projectTitle = project['title'];
    let projectDescription = project['description'];
    let projectLink = project['link'];
    let projectImage = project['image'];


    let projectHTML = `
      <div class="project-card">
        <img class="image" src="${projectImage}"></img>
          <div class="content">
            <p class="title">${projectTitle}</p>
            <p class="description">${projectDescription}</p>
            <a class="links" href="${projectLink}">Github</a>
            </div>
      </div>
      <div class="divider short"></div>`
    
    document.getElementById('projects').innerHTML += projectHTML;
  }

});