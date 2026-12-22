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
