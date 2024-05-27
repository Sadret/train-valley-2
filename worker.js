importScripts("solver.js");
onmessage = (m) => postMessage(solver.Solve(m.data));
