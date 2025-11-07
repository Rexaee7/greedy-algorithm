const statesNeeded = new Set(["mt", "wa", "or", "id", "nv", "ut", "ca", "az"]);
const stations = {
  kone: new Set(["id", "nv", "ut"]),
  ktwo: new Set(["wa", "id", "mt"]),
  kthree: new Set(["or", "nv", "ca"]),
  kfour: new Set(["nv", "ut"]),
  kfive: new Set(["ca", "az"])
};

function greedySetCover(states, stations) {
  const finalStations = new Set();

  while (states.size) {
    let bestStation = null;
    let statesCovered = new Set();

    for (let [station, statesForStation] of Object.entries(stations)) {
      const covered = new Set([...states].filter(s => statesForStation.has(s)));
      if (covered.size > statesCovered.size) {
        bestStation = station;
        statesCovered = covered;
      }
    }

    for (let s of statesCovered) states.delete(s);
    finalStations.add(bestStation);
  }

  return finalStations;
}

console.log("Greedy Set Cover →", greedySetCover(statesNeeded, stations));