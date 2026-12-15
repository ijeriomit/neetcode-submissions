class Solution {
    /**
     * @param {string} s
     * @param {number} k
     * @return {number}
     */
    maxVowels(s, k) {

        const vowels = new Set(['a', 'e', 'i', 'o', 'u']);
        let maxVowels = 0;

        let l = 0;
        let r = 0;
        let currNum = 0;
        while(r < s.length){
            if(r >= k) {
                if(vowels.has(s[l])){
                    currNum--;
                }
                l++;
            }
            if(vowels.has(s[r])){
                currNum++;
                maxVowels = Math.max(currNum, maxVowels);
            }
            r++;
        }

        return maxVowels;
    }
}
