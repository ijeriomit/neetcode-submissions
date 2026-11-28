class Solution {
    /**
     * @param {character[][]} board
     * @return {boolean}
     */
    isValidSudoku(board) {
        const rows = new Map();
        const cols = new Map();
        const grids = new Map();

        const initHashSets = function() { 
            for(let i =0; i < board.length; i++){
                rows.set(i, new Set());
                cols.set(i, new Set());
                grids.set(i, new Set());
            }
        }
        const getGridIndex = function(r,c){
            if(r < 3 && c < 3){
                return 0;
            } else if(r < 3 && c >= 3 && c < 6){
                return 1;
            } else if(r < 3 && c >= 6){
                return 2;
            } else if(r >= 3 && r < 6 && c < 3){
                return 3;
            } else if(r >= 3 && r < 6 && c >= 3 && c < 6){
                return 4;
            } else if(r >= 3 && r < 6 && c >= 6){
                return 5;
            } else if(r >= 6 && c < 3){
                return 6;
            } else if(r >= 6 && c >= 3 && c < 6){
                return 7;
            } else if(r >= 6 && c >= 6){
                return 8;
            }
        }
        initHashSets();

        for(let r =0; r < board.length; r++){
            for(let c = 0; c < board[0].length; c++){
                const g = getGridIndex(r,c);
                if(cols.get(c).has(board[r][c]) || rows.get(r).has(board[r][c]) || grids.get(g).has(board[r][c])){
                    return false;
                }
                if(board[r][c] != ".") {
                    cols.get(c).add(board[r][c]);
                    rows.get(r).add(board[r][c]);
                    grids.get(g).add(board[r][c]);
                    // console.log("indexes: [", r, c, g,']');
                }
            }
        }
        return true;
    }
}
