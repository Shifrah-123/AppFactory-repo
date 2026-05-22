
class Solution {
    ispalindrome(s) {

        let l = 0;
        let r = s.length -1;

        while(l<r){
            while(l < r && !this.alphaNumeric(s[l])){
                l++;
            }
            while(l < r && !this.alphaNumeric(s[r])){
                r--;
            }
            if (s[l].toLowerCase() !== s[r].toLowerCase()){
                return false
            }
            l++;
            r--;
        }

        return true;



    }

    alphaNumeric(c) {
        return(
            ('A' <= c && c <= 'Z')||
            ('a' <= c && c <= 'z')||
            ('0' <= c && c <= '9')
        )
    };
};