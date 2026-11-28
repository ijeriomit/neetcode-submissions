class Solution {
    /**
     * @param {string} path
     * @return {string}
     */
    simplifyPath(path) {
        const splitPath = path.split("/");
        const pathStack = [];
        for(const part of splitPath){
            if(part == "." || part == ""){
                continue;
            }
            if(part == ".."){
                pathStack.pop();
                continue;
            }
            pathStack.push(part);
        }

        return "/" + pathStack.join("/");
    }
}
