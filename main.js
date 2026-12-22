const margin = {
  top: 0,
  right: 30,
  bottom: 20,
  left: 10,
};

const width = 960;
const height = 960;

// Chargement du fichier JSON
const svg = d3
  .select("#visu-tp4")
  .append("svg")
  .attr("width", width)
  .attr("height", height)
  .append("g")
  .attr("transform", `translate(${margin.left}, ${margin.top})`);

d3.json("got_social_graph.json").then(function (graph) {
  const nodes = graph.nodes;
  const links = graph.links;

  // Création de la matrice d'adjacence
  const adjacencymatrix = createAdjacencyMatrix(nodes, links);

  // Vérification des données
  console.log("Nombre de sommets :", nodes.length);
  console.log("Nombre d'arêtes :", links.length);
  console.log("Nombre de cellules :", adjacencymatrix.length);
});

//ECHELLE D'INTENSITE

// Calcul du poids maximal des relations
const maxWeight = d3.max(links, (d) => +d.weight);

// Création de l'échelle de couleurs
const scale = d3
  .scaleQuantize()
  .domain([0, maxWeight])
  .range(d3.schemeBlues[9]);

// Vérification
console.log("Poids maximal :", maxWeight);
console.log("Couleur pour un poids de 5 :", scale(5));
