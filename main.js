function knightMoves(start, target){
    const shortestPath = bfs(start, target);
}

function bfs (start, target){

}

function getValidMoves(position){
    const moves = [
        [ 2,  1], [ 2, -1],
        [-2,  1], [-2, -1],
        [ 1,  2], [ 1, -2],
        [-1,  2], [-1, -2]
    ];

    let validMoves =[];
    moves.forEach((moves) => {
        const newRow = position[0] + moves[0];
        const newCol = position[1] + moves[1];
        const newPosition = [newRow, newCol];
        if(isValidPosition(newPosition)){
            validMoves.push(newPosition);
        }
    })
    return validMoves;
}

function isValidPosition(position){
    if(position[0] <= 7 && position[0] >= 0 && position[1] >=0 && position[1] <= 7){
        return true;
    } 
    return false;
}

function reconstructPath (parentsMap, start, target){

}