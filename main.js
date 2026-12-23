// 1. Initialisation du SVG
const margin = {
  top: 150,
  right: 30,
  bottom: 20,
  left: 150,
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

    // 3. Création de la matrice symétrique
    const adjacencymatrix = createAdjacencyMatrix(
      nodes,
      links,
      undefined,
      true,
    );

    const maxWeight = d3.max(adjacencymatrix, (d) => d.weight);

    const scale = d3
      .scaleQuantize()
      .domain([0, maxWeight])
      .range(d3.schemeBlues[9]);

    // 5. Échelle discrète
    const positionsPersonnages = d3.range(nodes.length);

    const echellexy = d3
      .scaleBand()
      .range([0, 1000])
      .domain(appearances)
      .paddingInner(0.1)
      .align(0)
      .round(true);

    // 6. Échelle ordinale des zones
    const zoneScale = d3.scaleOrdinal(d3.schemeCategory10);

    const opacityScale = d3
      .scaleLinear()
      .domain([0, maxWeight])
      .range([0.35, 1])
      .clamp(true);
    // 4 et 6. Dessin de la matrice
    const matrixViz = svg
      .selectAll("rect")
      .data(adjacencymatrix)
      .join("rect")
      .attr("width", echellexy.bandwidth())
      .attr("height", echellexy.bandwidth())
      .attr("x", (d) => echellexy(d.x))
      .attr("y", (d) => echellexy(d.y))
      .style("stroke", "#ffffff")
      .style("stroke-width", "0.2px")
      .style("fill", (d) =>
        d.zone_s === d.zone_t ? zoneScale(d.zone_s) : "#ffffff",
      )
      .style("fill-opacity", (d) =>
        d.weight > 0 ? opacityScale(d.weight) : 0,
      ); // 7. Groupe des lignes
    const rows = svg
      .append("g")
      .selectAll("g")
      .data(nodes)
      .join("g")
      .attr("transform", (d) => `translate(0, ${echellexy(d.id)})`);

    rows
      .append("text")
      .attr("x", -5)
      .attr("y", echellexy.bandwidth() / 2)
      .attr("text-anchor", "end")
      .attr("dominant-baseline", "middle")
      .text((d) => d.character)
      .style("font-size", "10px");

    // 7. Groupe des colonnes
    const columns = svg
      .append("g")
      .selectAll("g")
      .data(nodes)
      .join("g")
      .attr("transform", (d) => `translate(${echellexy(d.id)}, 0) rotate(-90)`);

    columns
      .append("text")
      .attr("x", 5)
      .attr("y", echellexy.bandwidth() / 2)
      .attr("text-anchor", "start")
      .text((d) => d.character)
      .style("font-size", "10px");

    // Fonction de réordonnancement
    function update(newPositions) {
      echellexy.domain(newPositions);

      rows
        .transition()
        .duration(800)
        .attr("transform", (d) => `translate(0, ${echellexy(d.id)})`);

      columns
        .transition()
        .duration(800)
        .attr(
          "transform",
          (d) => `translate(${echellexy(d.id)}, 0) rotate(-90)`,
        );

      matrixViz
        .transition()
        .duration(800)
        .attr("x", (d) => echellexy(d.x))
        .attr("y", (d) => echellexy(d.y));
    }

    // Événement du sélecteur HTML
    d3.select("#order-select").on("change", function () {
      const selectedOrder = this.value;

      if (selectedOrder === "appearances") {
        update(appearances);
      } else if (selectedOrder === "zones") {
        update(zones);
      } else if (selectedOrder === "influences") {
        update(influences);
      }
    });
  })
  .catch(function (error) {
    console.error("Erreur lors du chargement des données :", error);
  });
