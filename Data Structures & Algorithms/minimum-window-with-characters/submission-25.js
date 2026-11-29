class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {string}
     */
    minWindow(s, t) {
        const tMap = new Map();
        const containsSubstring = function(map1, map2){
            for(const [key,item] of map1){
                // console.log("CS: ,", key,item);
                if(!map2.has(key) || map2.get(key) < item){
                    return false;
                }
            }
            return true;
        }
        const updateMap = function(map, val){
            if(!map.has(val)){
                map.set(val, 1);
            } else {
                map.set(val, map.get(val) + 1);
            }
        }

        for(const c of t){
            updateMap(tMap, c);
        }
        const sMap = new Map();
        let start = 0;
        let minStr = "";
        for(let end =0; end < s.length; end++){
            updateMap(sMap, s[end]);
            // console.log("Updating map: ", sMap, "tMap: ", tMap);
            if(containsSubstring(tMap, sMap)) {
                while(true){
                    if(sMap.get(s[start]) == tMap.get(s[start])){
                        break;
                    }
                    sMap.set(s[start], sMap.get(s[start]) - 1);
                    start++;
                }
                const sub = s.substring(start, end + 1);
                // console.log("Sub: ", sub, tMap, sMap, end, start);
                minStr = (minStr == "" || sub.length < minStr.length) ? sub : minStr;
            }
           
        }
        return minStr;
    }
}
