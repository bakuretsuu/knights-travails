function knightMoves(start, target){
    const shortestPath = bfs(start, target);
    console.log(`You made it in ${shortestPath.length - 1} moves! Here's your path:`);
    console.log(shortestPath);
}

function bfs(start, target) {
    let queue = [];
    let visited = new Set();
  
    queue.push([start, [start]]);
    visited.add(JSON.stringify(start));
  
    while (queue.length > 0) {
      const [node, path] = queue.shift();

        if (JSON.stringify(node) === JSON.stringify(target)) {
            return path;
        }
  
     
      const neighbors = getValidMoves(node);
  
      for (const next of neighbors) {
        const key = JSON.stringify(next);
        if (!visited.has(key)) {
          visited.add(key);
          queue.push([next, [...path, next]]);
        }
      }
    }
  
    return null; 
}


function getValidMoves(position){
    const moves = [
        [ 2,  1], [ 2, -1],
        [-2,  1], [-2, -1],
        [ 1,  2], [ 1, -2],
        [-1,  2], [-1, -2]
    ];

    let validMoves =[];
    moves.forEach((offset) => {
        const newRow = position[0] + offset[0];
        const newCol = position[1] + offset[1];
        const newPosition = [newRow, newCol];
        if(isValidPosition(newPosition)){
            validMoves.push(newPosition);
        }
    });
    return validMoves;
}

function isValidPosition(position){
    if(position[0] <= 7 && position[0] >= 0 && position[1] >=0 && position[1] <= 7){
        return true;
    } 
    return false;
}

knightMoves([0,0], [7,7]);
knightMoves([3,3], [4,3]);
knightMoves([0,0], [1,2]);

