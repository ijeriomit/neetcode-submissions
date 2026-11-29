class Solution {
    /**
     * @param {number[][]} triangle
     * @return {number}
     */
    minimumTotal(triangle) {
        let preFixRow = [];
        for(let level = triangle.length - 1; level >= 0; level--){
            for(let i = 0; i < triangle[level].length; i++){
                if(level == triangle.length - 1){
                    preFixRow.push(triangle[level][i]);
                    // console.log("preFixRow: ", preFixRow);
                    continue;
                }
                preFixRow[i] = Math.min(preFixRow[i], preFixRow[i+1]) + triangle[level][i];
                // console.log(preFixRow, Math.min(preFixRow[i], preFixRow[i+1]));

            }
        }
        return preFixRow[0];
    }
}
