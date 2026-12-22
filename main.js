// 1. Initialisation du SVG
const margin = {
  top: 0,
  right: 30,
  bottom: 20,
  left: 10,
};

const width = 960;
const height = 960;

const svg = d3
  .select("#visu-tp4")
  .append("svg")
  .attr("width", width)
  .attr("height", height)
  .append("g")
  .attr("transform", `translate(${margin.left}, ${margin.top})`);

// 2. Chargement des données
d3.json("got_social_graph.json")
  .then(function (graph) {
    const nodes = graph.nodes;
    const links = graph.links;

    // 3. Création de la matrice d'adjacence
    const adjacencymatrix = createAdjacencyMatrix(nodes, links);

    // Échelle de couleurs
    const maxWeight = d3.max(links, (d) => +d.weight);

    const scale = d3
      .scaleQuantize()
      .domain([0, maxWeight])
      .range(d3.schemeBlues[9]);

    // 4. Dessin initial de la grille
    const matrixViz = svg
      .selectAll("rect")
      .data(adjacencymatrix)
      .join("rect")
      .attr("width", 5)
      .attr("height", 5)
      .attr("x", (d) => d.x * 6)
      .attr("y", (d) => d.y * 6)
      .style("stroke", "#ffffff")
      .style("stroke-width", "0.2px")
      .style("fill", (d) => scale(d.weight));
  })
  .catch(function (error) {
    console.error("Erreur lors du chargement des données :", error);
  });
